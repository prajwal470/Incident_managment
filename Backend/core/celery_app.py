from celery import Celery
import ssl


REDIS_URL = "rediss://default:****@some-redis-host:12345"

celery_app = Celery(
    "worker",
    broker=REDIS_URL,
    backend=REDIS_URL,
)

celery_app.conf.broker_use_ssl = {
    "ssl_cert_reqs": ssl.CERT_NONE
}

celery_app.conf.redis_backend_use_ssl = {
    "ssl_cert_reqs": ssl.CERT_NONE
}



celery_app.autodiscover_tasks(["task.incident_tasks"])