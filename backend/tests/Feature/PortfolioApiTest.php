<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PortfolioApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_portfolio_endpoint_returns_seeded_data(): void
    {
        $this->seed();

        $response = $this->getJson('/api/portfolio');

        $response->assertOk()
            ->assertJsonPath('profile.name', 'Rafly Al Razaq')
            ->assertJsonCount(7, 'projects')
            ->assertJsonCount(6, 'skills');
    }

    public function test_projects_can_be_filtered_by_category(): void
    {
        $this->seed();

        $response = $this->getJson('/api/projects?category=backend');

        $response->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.slug', 'micro-service');
    }

    public function test_contact_submission_persists_message_and_validates(): void
    {
        Mail::fake();

        $bad = $this->postJson('/api/contact', [
            'name' => 'A',
            'email' => 'not-an-email',
            'subject' => 'Hi',
            'message' => 'short',
        ]);
        $bad->assertStatus(422);

        $good = $this->postJson('/api/contact', [
            'name' => 'Test Visitor',
            'email' => 'visitor@example.com',
            'subject' => 'Backend Internship Opportunity',
            'message' => 'Hello Rafly, we would like to discuss a backend engineering role.',
            'locale' => 'en',
        ]);

        $good->assertCreated()
            ->assertJsonPath('ok', true);

        $this->assertDatabaseHas('contact_messages', [
            'email' => 'visitor@example.com',
            'subject' => 'Backend Internship Opportunity',
            'status' => 'unread',
        ]);
    }

    public function test_honeypot_blocks_silent_bot_without_storing(): void
    {
        $response = $this->postJson('/api/contact', [
            'name' => 'Spam Bot',
            'email' => 'bot@example.com',
            'subject' => 'Buy links',
            'message' => 'Automated spam payload message here.',
            'website' => 'https://spam.example.com',
        ]);

        $response->assertCreated();
        $this->assertDatabaseCount('contact_messages', 0);
    }
}
