#!/bin/sh
set -e

mkdir -p /app/data
python manage.py migrate --noinput

# Seed initial portfolio + train SLM only if database has no Profile yet
python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()
from portfolio.models import Profile
from django.core.management import call_command
if not Profile.objects.exists():
    call_command('seed_portfolio')
"

exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 2
