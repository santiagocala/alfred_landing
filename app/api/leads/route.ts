import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

/**
 * Lead Submission API Route
 *
 * Handles form submissions from:
 * - Empresas (B2B fleet leads)
 * - Talleres (workshop applications)
 * - Alianzas (B2B2C partner leads)
 *
 * Flow:
 * 1. Receives form data with segment identifier
 * 2. Adds UTM params and source tracking
 * 3. Forwards to segment-specific Slack webhook
 * 4. Falls back to local file storage in dev if webhook not set
 */

// Webhook URLs from env
const WEBHOOK_URLS: Record<string, string | undefined> = {
    empresas: process.env.NEXT_PUBLIC_SLACK_WEBHOOK_EMPRESAS,
    talleres: process.env.NEXT_PUBLIC_SLACK_WEBHOOK_TALLERES,
    alianzas: process.env.NEXT_PUBLIC_SLACK_WEBHOOK_ALIANZAS,
};

interface LeadPayload {
    segment: 'empresas' | 'talleres' | 'alianzas';
    formData: Record<string, unknown>;
    metadata: {
        source: string;
        submittedAt: string;
        userAgent?: string;
        utmParams?: Record<string, string>;
    };
}

export async function POST(request: NextRequest) {
    try {
        const body: LeadPayload = await request.json();
        const { segment, formData, metadata } = body;

        // Validate segment
        if (!['empresas', 'talleres', 'alianzas'].includes(segment)) {
            return NextResponse.json(
                { error: 'Invalid segment' },
                { status: 400 }
            );
        }

        // Add timestamp if not present
        const enrichedData = {
            ...formData,
            _metadata: {
                ...metadata,
                submittedAt: metadata.submittedAt || new Date().toISOString(),
                segment,
            },
        };

        // Try to send to Slack webhook
        const webhookUrl = WEBHOOK_URLS[segment];

        if (webhookUrl) {
            try {
                const slackPayload = formatSlackMessage(segment, enrichedData);
                const response = await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(slackPayload),
                });

                if (!response.ok) {
                    console.error(`[Leads API] Slack webhook failed: ${response.statusText}`);
                    // Fall through to local storage
                    await storeLocally(segment, enrichedData);
                }
            } catch (error) {
                console.error('[Leads API] Slack webhook error:', error);
                await storeLocally(segment, enrichedData);
            }
        } else {
            // No webhook configured, store locally
            console.warn(`[Leads API] No webhook configured for ${segment}, storing locally`);
            await storeLocally(segment, enrichedData);
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('[Leads API] Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

/**
 * Format Slack message with rich formatting
 */
function formatSlackMessage(
    segment: string,
    data: Record<string, unknown>
): object {
    const segmentLabels: Record<string, string> = {
        empresas: '🏢 Nuevo Lead - Empresas',
        talleres: '🔧 Nueva Aplicación - Talleres',
        alianzas: '🤝 Nuevo Lead - Alianzas',
    };

    const title = segmentLabels[segment] || 'Nuevo Lead';
    const fields = Object.entries(data)
        .filter(([key]) => !key.startsWith('_'))
        .map(([key, value]) => ({
            type: 'mrkdwn',
            text: `*${formatFieldName(key)}:*\n${value || 'No especificado'}`,
        }));

    return {
        blocks: [
            {
                type: 'header',
                text: {
                    type: 'plain_text',
                    text: title,
                    emoji: true,
                },
            },
            {
                type: 'section',
                fields: fields.slice(0, 10), // Slack limit
            },
            {
                type: 'context',
                elements: [
                    {
                        type: 'mrkdwn',
                        text: `Enviado: ${new Date().toLocaleString('es-CO')}`,
                    },
                ],
            },
        ],
    };
}

/**
 * Format field name for display
 */
function formatFieldName(key: string): string {
    return key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (str) => str.toUpperCase())
        .replace(/_/g, ' ');
}

/**
 * Store lead locally when webhook is not available (dev only)
 */
async function storeLocally(
    segment: string,
    data: Record<string, unknown>
): Promise<void> {
    if (process.env.NODE_ENV !== 'development') {
        console.warn('[Leads API] Local storage only available in development');
        return;
    }

    try {
        const logsDir = path.join(process.cwd(), '.leads');
        const filePath = path.join(logsDir, `${segment}.json`);

        // Create directory if needed
        if (!fs.existsSync(logsDir)) {
            fs.mkdirSync(logsDir, { recursive: true });
        }

        // Read existing leads or start fresh
        let leads: Record<string, unknown>[] = [];
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf-8');
            leads = JSON.parse(content);
        }

        // Add new lead
        leads.push(data);

        // Write back
        fs.writeFileSync(filePath, JSON.stringify(leads, null, 2));
        console.log(`[Leads API] Lead stored locally: ${filePath}`);
    } catch (error) {
        console.error('[Leads API] Failed to store locally:', error);
    }
}
