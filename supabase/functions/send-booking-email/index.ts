import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface BookingRequest {
  name: string;
  phone: string;
  email: string;
  guests: string;
  date: string;
  time: string;
  occasion: string;
  targetEmail?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const booking: BookingRequest = await req.json();
    const destinationEmail = booking.targetEmail || "nprathamesh519@gmail.com";

    console.log("New Table Booking Received:", booking);
    console.log(`Sending email notification to ${destinationEmail}...`);

    // SMTP / Supabase Email Dispatch Logic
    // If SMTP_HOST or RESEND_API_KEY environment variables are present, send email via API
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "Classy Castle Bookings <onboarding@resend.dev>",
          to: [destinationEmail],
          subject: `✨ New Table Reservation: ${booking.name} (${booking.guests} Guests)`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #D4AF37; border-radius: 12px; background-color: #0f0f11; color: #f4e8c1;">
              <h2 style="color: #D4AF37; border-bottom: 1px solid #D4AF37; padding-bottom: 10px;">🏰 Classy Castle - New Table Reservation</h2>
              <p style="font-size: 16px;">A new reservation request has been submitted by a customer.</p>
              <table style="width: 100%; border-collapse: collapse; margin-top: 15px; color: #ffffff;">
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Customer Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.name}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.phone}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Customer Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.email || "N/A"}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Number of Guests:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.guests}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Reservation Date:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.date}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Reservation Time:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.time}</td></tr>
                <tr><td style="padding: 8px; border-bottom: 1px solid #333;"><strong>Occasion:</strong></td><td style="padding: 8px; border-bottom: 1px solid #333;">${booking.occasion || "Standard Dining"}</td></tr>
              </table>
              <p style="margin-top: 20px; font-size: 12px; color: #888;">Classy Castle Restaurant Management System</p>
            </div>
          `,
        }),
      });

      const responseData = await res.json();
      console.log("Email provider response:", responseData);
    } else {
      console.log("RESEND_API_KEY environment variable not set. Logged booking locally.");
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Booking received and notified to ${destinationEmail}`,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      },
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error in send-booking-email edge function:", error);
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
