# Dockerfile for the Django API on Render.
# The React frontend is deployed separately as the static service in render.yaml.
FROM python:3.11-slim

# Install system dependencies required by psycopg2.
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    gcc && \
    rm -rf /var/lib/apt/lists/*

# Set Python environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Create work directory
WORKDIR /app

# Install Python dependencies.
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy the Django application.
COPY backend/ ./backend/
WORKDIR /app/backend

# Render provides PORT at runtime; 8000 is convenient for local Docker runs.
ENV PORT=8000
EXPOSE 8000

# Run database migrations and collect static assets before starting the API.
CMD ["sh", "-c", "python manage.py migrate && python manage.py collectstatic --no-input && exec gunicorn convosis_backend.wsgi:application --bind 0.0.0.0:${PORT}"]
