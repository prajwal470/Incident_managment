cerely : python -m celery -A core.celery_app worker --pool=solo --loglevel=info
fast api :  uvicorn main:app --reload