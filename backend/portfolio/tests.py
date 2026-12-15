from django.core.management import call_command
from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient


class PortfolioAPITests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('seed_portfolio')

    def setUp(self):
        self.client = APIClient()

    def test_portfolio_home_endpoint(self):
        res = self.client.get(reverse('portfolio-home'))
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['profile']['name'], 'Bharath D.')
        self.assertEqual(len(res.data['featured_projects']), 3)

    def test_project_detail_endpoint(self):
        res = self.client.get(reverse('project-detail', kwargs={'slug': 'predictive-maintenance'}))
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['title'], 'Predictive Maintenance System')

    def test_contact_submission_saves_message(self):
        payload = {
            'name': 'Ada Lovelace',
            'email': 'ada@example.com',
            'subject': 'Backend Role',
            'message': 'Interested in discussing a Django API role.',
        }
        res = self.client.post(reverse('contact-submit'), payload, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res.data['status'], 'ok')

    def test_assistant_answers_grounded_questions(self):
        res = self.client.post(
            reverse('assistant-query'),
            {'query': 'Tell me about his SecureKloud internship'},
            format='json',
        )
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertIn('SecureKloud', res.data['text'])
        self.assertEqual(res.data['state'], 'EXPLAINING')

    def test_assistant_out_of_scope_guard(self):
        res = self.client.post(
            reverse('assistant-query'),
            {'query': 'What is the weather today?'},
            format='json',
        )
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data['state'], 'IDLE')

    def test_studio_add_knowledge_and_retrain_slm(self):
        payload = {
            'topic': 'Hackathon Win',
            'keywords': ['hackathon', 'winner', 'award'],
            'answer': 'Bharath won 1st place at the Chennai Backend Hackathon 2026.',
            'state': 'EXPLAINING',
        }
        res = self.client.post(reverse('studio-knowledge'), payload, format='json')
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertGreater(res.data['slm']['num_documents'], 0)

        qa = self.client.post(
            reverse('assistant-query'),
            {'query': 'Did he win any hackathon?'},
            format='json',
        )
        self.assertEqual(qa.status_code, status.HTTP_200_OK)
        self.assertIn('Chennai Backend Hackathon', qa.data['text'])

    def test_assistant_capability_fit_with_typo(self):
        res = self.client.post(
            reverse('assistant-query'),
            {'query': 'I wanna build a project with sringboot backend aND ANGULAR FRONTEND can he able to handle it'},
            format='json',
        )
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertIn('Spring Boot', res.data['text'])
        self.assertIn('Angular', res.data['text'])
