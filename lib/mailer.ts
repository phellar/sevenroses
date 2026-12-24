import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2";
import { site } from "@/lib/data";

// Server only: imported by app/contact/actions.ts. Settings are described in .env.example.
let client: SESv2Client | undefined;

function getClient() {
  if (client) return client;
  const region = process.env.SES_REGION;
  const accessKeyId = process.env.SES_ACCESS_KEY_ID;
  const secretAccessKey = process.env.SES_SECRET_ACCESS_KEY;
  if (!region || !accessKeyId || !secretAccessKey) {
    throw new Error("Amazon SES is not configured. Set the SES_* variables listed in .env.example.");
  }
  client = new SESv2Client({ region, credentials: { accessKeyId, secretAccessKey } });
  return client;
}

export async function sendMail({ subject, text, replyTo }: { subject: string; text: string; replyTo: string }) {
  const from = process.env.CONTACT_FROM || site.email;
  const to = process.env.CONTACT_TO || site.email;

  await getClient().send(
    new SendEmailCommand({
      FromEmailAddress: `Sevenroses website <${from}>`,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: [replyTo],
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: { Text: { Data: text, Charset: "UTF-8" } },
        },
      },
    }),
    { abortSignal: AbortSignal.timeout(10_000) },
  );
}
