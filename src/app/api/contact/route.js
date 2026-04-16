import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request) {
    const data = await request.json()

    const { name, email, phone, message } = data

    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "azure.dragon.ml@gmail.com",
            subject: "New Contact Form Submission",
            html: `
                <h2>New Contact Message</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Message:</strong> ${message}</p>
            `,
        })

        return Response.json({ success: true })
    } catch (error) {
        return Response.json({ error })
    }
}