import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request) {
    const data = await request.json()

    const {
        company,
        contact,
        email,
        phone,
        pickup,
        delivery,
        freight,
        weight,
        details
    } = data

    try {
        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: "azure.dragon.ml@gmail.com",
            subject: "New Quote Request",
            html: `
                <h2>New Quote Request</h2>

                <p><strong>Company:</strong> ${company}</p>
                <p><strong>Contact:</strong> ${contact}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>

                <hr/>

                <p><strong>Pickup Location:</strong> ${pickup}</p>
                <p><strong>Delivery Location:</strong> ${delivery}</p>
                <p><strong>Freight Type:</strong> ${freight}</p>
                <p><strong>Weight:</strong> ${weight}</p>

                <hr/>

                <p><strong>Additional Details:</strong></p>
                <p>${details}</p>
            `,
        })

        return Response.json({ success: true })
    } catch (error) {
        return Response.json({ error })
    }
}