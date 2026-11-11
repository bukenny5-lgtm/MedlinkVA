# MedLink VA CTA and campaign links

Verified against `src/routes/AppRoutes.tsx` on 11 November 2026. Production domain: `https://medlinkva.com`.

## Verified direct links

| CTA purpose | Route | Production URL | Recommended use |
| --- | --- | --- | --- |
| Homepage | `/` | https://medlinkva.com/ | Brand awareness and general campaigns |
| Hire a VMA | `/hire-an-mva` | https://medlinkva.com/hire-an-mva | Employer education and healthcare-practice awareness |
| Book a consultation | `/book-consultation` | https://medlinkva.com/book-consultation | High-intent healthcare-practice lead generation |
| Training | `/classes` | https://medlinkva.com/classes | Learner acquisition and training campaigns |
| Contact | `/contact` | https://medlinkva.com/contact | General enquiries and support questions |
| Events | `/events/official-launch` | https://medlinkva.com/events/official-launch | Current featured event awareness and registration |
| Resources | `/resources` | https://medlinkva.com/resources | Educational content and organic/social discovery |
| Services | `/services` | https://medlinkva.com/services | Healthcare workflow support discovery |

The current featured event detail and registration page is `/events/official-launch`. Its registration destination is an external Eventbrite URL from the event content, so the website can measure the outbound registration click but cannot confirm completed registration.

## Ready-to-share UTM examples

UTM values use lowercase `utm_source`, `utm_medium`, and `utm_campaign`. No personal information should be placed in UTM parameters.

### Hire a VMA awareness

- LinkedIn: https://medlinkva.com/hire-an-mva?utm_source=linkedin&utm_medium=social&utm_campaign=hire_vma_awareness
- Facebook: https://medlinkva.com/hire-an-mva?utm_source=facebook&utm_medium=social&utm_campaign=hire_vma_awareness
- TikTok: https://medlinkva.com/hire-an-mva?utm_source=tiktok&utm_medium=social&utm_campaign=hire_vma_awareness
- WhatsApp: https://medlinkva.com/hire-an-mva?utm_source=whatsapp&utm_medium=messaging&utm_campaign=hire_vma_awareness
- Email: https://medlinkva.com/hire-an-mva?utm_source=email&utm_medium=email&utm_campaign=hire_vma_awareness

### Consultation lead generation

- LinkedIn: https://medlinkva.com/book-consultation?utm_source=linkedin&utm_medium=social&utm_campaign=consultation
- Facebook: https://medlinkva.com/book-consultation?utm_source=facebook&utm_medium=social&utm_campaign=consultation
- TikTok: https://medlinkva.com/book-consultation?utm_source=tiktok&utm_medium=social&utm_campaign=consultation
- WhatsApp: https://medlinkva.com/book-consultation?utm_source=whatsapp&utm_medium=messaging&utm_campaign=consultation
- Email: https://medlinkva.com/book-consultation?utm_source=email&utm_medium=email&utm_campaign=consultation

### Training

- LinkedIn: https://medlinkva.com/classes?utm_source=linkedin&utm_medium=social&utm_campaign=training
- Facebook: https://medlinkva.com/classes?utm_source=facebook&utm_medium=social&utm_campaign=training
- TikTok: https://medlinkva.com/classes?utm_source=tiktok&utm_medium=social&utm_campaign=training
- WhatsApp: https://medlinkva.com/classes?utm_source=whatsapp&utm_medium=messaging&utm_campaign=training
- Email: https://medlinkva.com/classes?utm_source=email&utm_medium=email&utm_campaign=training

### Event launch

- LinkedIn: https://medlinkva.com/events/official-launch?utm_source=linkedin&utm_medium=social&utm_campaign=event_launch
- Facebook: https://medlinkva.com/events/official-launch?utm_source=facebook&utm_medium=social&utm_campaign=event_launch
- TikTok: https://medlinkva.com/events/official-launch?utm_source=tiktok&utm_medium=social&utm_campaign=event_launch
- WhatsApp: https://medlinkva.com/events/official-launch?utm_source=whatsapp&utm_medium=messaging&utm_campaign=event_launch
- Email: https://medlinkva.com/events/official-launch?utm_source=email&utm_medium=email&utm_campaign=event_launch

## Tracking notes

- `BrowserRouter` preserves the query string during the initial landing flow; no code was added that removes UTM parameters.
- Manual GA4 page views now send the full browser URL in `page_location` with campaign query parameters preserved. `page_path` uses the normalized route path plus the current query string.
- URL fragments are excluded from manual page-view parameters. Certificate verification inputs (`number`, `certificate`, and tokenized `/verify/:token` paths) are sanitized before page-view collection.
- No custom campaign storage or UTM parsing was introduced.
- Use GA4 DebugView or a production test session to verify acquisition attribution after publishing campaign links.
