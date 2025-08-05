import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { email } = await req.json()

    // Here you would integrate with your email service (SendGrid, Resend, etc.)
    // For now, we'll simulate sending an email
    console.log(`Sending welcome email to: ${email}`)

    // Simulate email sending
    const emailContent = {
      to: email,
      subject: "Welcome to Nivy - You're on the waitlist! ✨",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          <div style="background: white; border-radius: 16px; padding: 40px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.1);">
            <div style="margin-bottom: 30px;">
              <svg width="40" height="40" viewBox="0 0 24 24" style="margin: 0 auto;">
                <line x1="4" y1="12" x2="20" y2="12" stroke="#667eea" stroke-width="2" stroke-linecap="round"/>
                <line x1="12" y1="4" x2="12" y2="20" stroke="#667eea" stroke-width="2" stroke-linecap="round"/>
                <line x1="6" y1="6" x2="18" y2="18" stroke="#667eea" stroke-width="2" stroke-linecap="round"/>
                <line x1="18" y1="6" x2="6" y2="18" stroke="#667eea" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h1 style="color: #1a1a1a; font-size: 28px; font-weight: 600; margin-bottom: 16px;">Welcome to Nivy!</h1>
            <p style="color: #666; font-size: 18px; line-height: 1.6; margin-bottom: 30px;">
              Thank you for joining our waitlist. You're now part of an exclusive group that will experience the future of personalized commerce.
            </p>
            <div style="background: #f8f9ff; border-radius: 12px; padding: 24px; margin-bottom: 30px;">
              <h3 style="color: #667eea; font-size: 16px; font-weight: 600; margin-bottom: 12px;">What's Next?</h3>
              <p style="color: #666; font-size: 14px; line-height: 1.5; margin: 0;">
                We'll keep you updated on our progress and notify you as soon as Nivy is ready for early access. Get ready for a revolutionary shopping experience!
              </p>
            </div>
            <p style="color: #999; font-size: 14px; margin: 0;">
              Stay tuned for updates from the Nivy team
            </p>
          </div>
        </div>
      `
    }

    // In a real implementation, you would send the email here
    // Example with Resend:
    // const resend = new Resend(Deno.env.get('RESEND_API_KEY'))
    // await resend.emails.send(emailContent)

    return new Response(
      JSON.stringify({ success: true, message: 'Welcome email sent successfully' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})