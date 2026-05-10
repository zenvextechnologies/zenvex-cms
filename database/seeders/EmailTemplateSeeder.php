<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EmailTemplate;

class EmailTemplateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $templates = [
            [
                'title' => '1. Job Search: Following Up on an Application',
                'description' => 'Use this when a week or two has passed after applying, and you haven\'t heard back.',
                'subject' => 'Following up on my application for [Job Title] - [Your Name]',
                'body' => "Dear [Hiring Manager's Name or \"Hiring Team\"],\n\nI hope this email finds you well.\n\nI recently applied for the [Job Title] position at [Company Name] and wanted to reiterate my strong interest in the role. I am very excited about the possibility of bringing my skills in [Your Key Skill, e.g., UI/UX design or Python programming] to your team.\n\nI have attached my resume again for your convenience. Please let me know if you need any additional information or a portfolio of my past work.\n\nThank you for your time and consideration.\n\nBest regards,\n[Your Name]\n[Your Phone Number]\n[Link to LinkedIn/Portfolio]",
                'order' => 1
            ],
            [
                'title' => '2. Academic: Requesting a Letter of Recommendation',
                'description' => 'Use this when asking a professor or former manager for a reference.',
                'subject' => 'Recommendation Letter Request - [Your Name]',
                'body' => "Dear Professor [Last Name],\n\nI hope you are having a great week.\n\nI am currently applying for [Name of Scholarship / Master's Program / Job] at [Institution/Company Name]. Because I learned so much in your [Name of Course] class and greatly value your mentorship, I was hoping you might consider writing a strong letter of recommendation on my behalf.\n\nThe deadline for submission is [Date]. I have attached my current resume and a brief summary of my recent projects to help refresh your memory of my work.\n\nI completely understand if you are too busy right now, but I would be incredibly grateful for your support.\n\nSincerely,\n[Your Name]\n[Your Student ID]",
                'order' => 2
            ],
            [
                'title' => '3. Freelance/Agency: Cold Pitching a Client',
                'description' => 'Perfect for users trying to offer their creative, technical, or marketing services to a new business.',
                'subject' => "Quick question about [Company Name]'s [Website/Social Media/Branding]",
                'body' => "Hi [Client's First Name],\n\nMy name is [Your Name] and I specialize in helping businesses like yours improve their [Service you offer, e.g., digital marketing reach / website design].\n\nI have been following [Company Name] for a while and absolutely love your recent work on [Mention a recent project or product of theirs]. However, I noticed that you might be able to get even better results by tweaking your [Area of improvement, e.g., mobile app interface / ad copywriting].\n\nI recently helped a similar company increase their [Metric, e.g., user retention] by [Percentage/Number]%. I would love to share a few quick ideas with you.\n\nDo you have 10 minutes for a quick chat next [Day of the week]?\n\nBest,\n[Your Name]\n[Link to Agency Website or Portfolio]",
                'order' => 3
            ],
            [
                'title' => '4. Professional Workplace: Delivering a Final Project/Report',
                'description' => 'Use this when submitting completed work to a boss, teacher, or client.',
                'subject' => 'Final Delivery: [Name of Project/Report]',
                'body' => "Hi [Recipient Name],\n\nPlease find attached the final version of the [Project Name / Report Name].\n\nAs requested, I have included the [mention 1-2 key things included, e.g., updated presentation slides and the final budget analysis]. I have also ensured that all the feedback from our last meeting has been incorporated.\n\nPlease let me know if you need any further revisions or if you have any questions as you review the files.\n\nThank you,\n[Your Name]",
                'order' => 4
            ],
            [
                'title' => '5. General Workplace: Accepting a Job or Internship Offer',
                'description' => 'A polite and professional way to say "Yes" to an offer.',
                'subject' => 'Job Offer Acceptance - [Your Name]',
                'body' => "Dear [Hiring Manager Name / HR Contact],\n\nThank you so much for offering me the position of [Job Title] at [Company Name]. I am thrilled to accept your offer and am very excited to join the team.\n\nAs discussed, my starting date will be [Start Date]. Please let me know if there are any additional documents or onboarding materials I need to complete before my first day.\n\nThank you again for this wonderful opportunity. I look forward to contributing to the company.\n\nSincerely,\n[Your Name]\n[Your Phone Number]",
                'order' => 5
            ],
            [
                'title' => '6. Freelance/Agency: Sending a Project Proposal or Quote',
                'description' => 'Ideal for users pitching creative, tech, or marketing services to a potential client.',
                'subject' => "Project Proposal & Quote for [Client's Company Name] - [Your Company/Name]",
                'body' => "Hi [Client Name],\n\nIt was great speaking with you on [Day of week] about your goals for [Project Name, e.g., the new website redesign].\n\nI have put together a detailed proposal outlining how we can achieve these goals, along with a timeline and cost breakdown. Please find the PDF proposal attached to this email.\n\nLet me know if you have any questions or if you would like to adjust the scope of work. I am happy to hop on a quick call to discuss it further.\n\nLooking forward to the possibility of working together!\n\nBest,\n[Your Name]",
                'order' => 6
            ],
            [
                'title' => '7. Tech/Student: Requesting Technical Help or a Code Review',
                'description' => 'Perfect for computer science students or junior developers asking for guidance.',
                'subject' => 'Request for Code Review: [Project/Feature Name]',
                'body' => "Hi [Mentor/Senior Developer's Name],\n\nI hope you are doing well.\n\nI have just finished the initial draft for [Feature/Assignment Name, e.g., the user authentication module] and was hoping you could take a quick look.\n\nI am specifically looking for feedback on [mention a specific area, e.g., the database query efficiency or security checks]. I have pushed the code to the repository, and here is the link to the pull request: [Insert Link].\n\nLet me know if you spot anything I should improve. Thanks in advance for your time!\n\nBest regards,\n[Your Name]",
                'order' => 7
            ],
            [
                'title' => '8. Product Development: Requesting User Feedback on a Prototype',
                'description' => 'For app developers or designers asking test users for their opinions.',
                'subject' => 'We\'d love your feedback on our new prototype! 🚀',
                'body' => "Hi [User's Name],\n\nWe are currently developing a new feature for [App/Product Name] and we want to make sure we are building exactly what you need.\n\nWe have put together a clickable prototype, and we would be thrilled if you could take 5 minutes to test it out and share your thoughts. Your feedback will directly influence the final design.\n\nYou can access the prototype here: [Insert Link]\n\nThank you so much for helping us improve!\n\nCheers,\n[Your Name/Team Name]",
                'order' => 8
            ],
            [
                'title' => '9. Business/Networking: Sharing a Presentation Deck After a Meeting',
                'description' => 'Use this after presenting a report or pitch to a board, client, or organization.',
                'subject' => 'Follow-up: [Name of Presentation/Meeting] Deck Attached',
                'body' => "Dear [Recipient Name or \"Team\"],\n\nThank you for taking the time to meet with me today to discuss the [Topic, e.g., 2026 Impact Report]. I really appreciated the insightful questions and feedback.\n\nAs promised, I have attached a copy of the presentation deck for your reference. I have also included [mention any extra file, e.g., the detailed budget spreadsheet] that we briefly went over.\n\nPlease feel free to reach out if you need any further clarification before our next steps.\n\nBest regards,\n[Your Name]",
                'order' => 9
            ],
            [
                'title' => '10. General: Declining a Job/Internship Offer',
                'description' => 'How to politely say "no" without burning bridges.',
                'subject' => 'Job Offer: [Job Title] - [Your Name]',
                'body' => "Dear [Hiring Manager Name],\n\nThank you so much for offering me the [Job Title] position at [Company Name]. I deeply appreciate the time you took to interview me and share more about the team.\n\nAfter careful consideration, I must respectfully decline the offer. I have decided to accept another opportunity that aligns more closely with my current career goals.\n\nIt was a pleasure meeting you, and I wish you and the company all the best in the future. I hope we can cross paths again.\n\nSincerely,\n[Your Name]",
                'order' => 10
            ],
            [
                'title' => '11. Academic/Workplace: Asking for a Deadline Extension',
                'description' => 'How to ask for more time professionally and responsibly.',
                'subject' => 'Extension Request: [Name of Project/Assignment] - [Your Name]',
                'body' => "Dear [Professor/Manager's Name],\n\nI am writing to give you an update on my progress with [Project/Assignment Name]. While I have completed [mention what is done, e.g., the research phase], I am facing an unexpected delay with [mention the roadblock, e.g., gathering the final data points].\n\nTo ensure I deliver high-quality work, I would like to kindly request a short extension. Would it be possible to submit this on [Proposed New Date] instead of [Original Date]?\n\nI apologize for any inconvenience this may cause and appreciate your understanding.\n\nBest regards,\n[Your Name]",
                'order' => 11
            ],
            [
                'title' => '12. Networking: Reaching Out to University Alumni',
                'description' => 'A warm approach to connect with someone from the same school.',
                'subject' => 'Hello from a fellow [University Name] student!',
                'body' => "Hi [Alumni's Name],\n\nI hope you’re having a good week. My name is [Your Name] and I am currently studying [Your Major] at [University Name].\n\nI found your profile on LinkedIn and was really impressed by your career journey, especially your current role at [Their Company Name]. I am very interested in pursuing a similar path in [Industry Name].\n\nWould you be open to a brief 15-minute chat sometime next week? I would love to hear your advice on transitioning from university to the professional world.\n\nThank you for your time!\n\nBest,\n[Your Name]",
                'order' => 12
            ],
            [
                'title' => '13. Freelance/Agency: Following Up on an Overdue Invoice',
                'description' => 'A polite but firm reminder for clients who haven\'t paid yet.',
                'subject' => 'Gentle Reminder: Invoice #[Invoice Number] for [Project Name]',
                'body' => "Hi [Client Name],\n\nI hope you are doing well.\n\nI am just following up on Invoice #[Invoice Number] for the [Project Name] work, which was due on [Due Date]. I have attached a copy of the original invoice to this email for your convenience.\n\nCould you please let me know when I can expect the payment to be processed?\n\nIf the payment has already been sent, please disregard this message. Thank you!\n\nBest regards,\n[Your Name]",
                'order' => 13
            ],
            [
                'title' => '14. Workplace: Requesting Time Off (Vacation/Leave)',
                'description' => 'Standard corporate template for planning a holiday.',
                'subject' => 'Vacation Leave Request: [Dates of absence] - [Your Name]',
                'body' => "Hi [Manager's Name],\n\nI would like to request time off from [Start Date] to [End Date] for a personal vacation. I will return to work on [Return Date].\n\nBefore I leave, I will make sure all my current tasks are completed and hand over any pending items for the [Name of Project] to [Colleague's Name].\n\nPlease let me know if you need any further information to approve this request.\n\nThanks,\n[Your Name]",
                'order' => 14
            ],
            [
                'title' => '15. General: Resigning from a Job or Internship',
                'description' => 'The standard, professional way to give notice.',
                'subject' => 'Resignation - [Your Name]',
                'body' => "Dear [Manager's Name],\n\nPlease accept this email as formal notification that I am resigning from my position as [Job Title] at [Company Name]. My last day of work will be [Your Last Day, usually 2-4 weeks from date].\n\nI want to thank you for all the opportunities I’ve had during my time here. I have genuinely enjoyed working with the team and have learned a great deal.\n\nOver my final weeks, I will do everything possible to wrap up my duties and help train other team members for a smooth transition.\n\nI wish the company continued success in the future.\n\nSincerely,\n[Your Name]",
                'order' => 15
            ],
        ];

        $emailPostType = \App\Models\PostType::firstOrCreate(['slug' => 'email-template'], [
            'name'        => 'ইমেইল টেমপ্লেট',
            'description' => 'প্রফেশনাল ইমেইল টেমপ্লেট',
            'icon'        => '📧',
            'is_active'   => true,
            'sort_order'  => 9,
        ]);

        $emailTaxonomy = \App\Models\Taxonomy::firstOrCreate(['slug' => 'email-category', 'post_type_id' => $emailPostType->id], [
            'name'       => 'টেমপ্লেটের ধরন',
            'is_active'  => true,
            'sort_order' => 1,
        ]);

        $cat = \App\Models\Category::firstOrCreate(
            ['slug' => 'professional-emails'],
            [
                'name'        => 'প্রফেশনাল ইমেইল',
                'taxonomy_id' => $emailTaxonomy->id,
                'is_active'   => true,
            ]
        );

        \App\Models\Article::where('post_type_id', $emailPostType->id)->delete();

        foreach ($templates as $template) {
            $body = "<strong>Subject:</strong> " . $template['subject'] . "\n\n" . $template['body'];

            \App\Models\Article::create([
                'slug'         => \Illuminate\Support\Str::slug('email-' . substr($template['title'], 0, 20) . '-' . uniqid()),
                'title'        => $template['title'],
                'excerpt'      => $template['description'],
                'body'         => nl2br($body),
                'category_id'  => $cat->id,
                'post_type_id' => $emailPostType->id,
                'is_breaking'  => false,
                'published_at' => now(),
                'visibility'   => 'public',
            ]);
        }
    }
}
