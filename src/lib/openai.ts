import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openai;

export const generateWebsiteContent = async (businessInfo: any) => {
  const prompt = `
    Generate professional website content for a business with the following details:
    Business Name: ${businessInfo.businessName}
    Category: ${businessInfo.category}
    Services: ${businessInfo.services}
    Description: ${businessInfo.description}
    Theme Color: ${businessInfo.themeColor}

    Return the response as a valid JSON object with the following structure:
    {
      "heroTitle": "Catchy and professional headline",
      "heroSubtitle": "Engaging sub-headline",
      "aboutSection": "A compelling about us paragraph",
      "services": [
        { "title": "Service 1 Title", "description": "Short description" },
        { "title": "Service 2 Title", "description": "Short description" },
        { "title": "Service 3 Title", "description": "Short description" }
      ],
      "testimonials": [
        { "name": "Client Name", "feedback": "Positive testimonial", "role": "Client Position" },
        { "name": "Client Name", "feedback": "Positive testimonial", "role": "Client Position" }
      ],
      "cta": "Strong call to action text",
      "seoDescription": "Meta description for SEO"
    }
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o', // Or gpt-3.5-turbo if cost is an issue
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  });

  return JSON.parse(response.choices[0].message.content || '{}');
};
