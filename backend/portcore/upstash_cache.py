
import json
import os

from django.core.cache.backends.base import BaseCache
from upstash_redis import Redis


class UpstashCache(BaseCache):

    def __init__(self, server, params):
        super().__init__(params)

        url = os.getenv("UPSTASH_REDIS_REST_URL")
        token = os.getenv("UPSTASH_REDIS_REST_TOKEN")

        if not url or not token:
            raise ValueError("Upstash REST credentials are missing.")

        self.client = Redis(url=url, token=token)

    def get(self, key, default=None, version=None):
        key = self.make_and_validate_key(key, version=version)
        value = self.client.get(key)

        if value is None:
            return default

        return json.loads(value)

    def set(self, key, value, timeout=None, version=None):
        key = self.make_and_validate_key(key, version=version)

        if timeout is None:
            timeout = self.default_timeout

        if timeout == 0:
            self.client.delete(key)
            return True

        serialized = json.dumps(value)

        self.client.set(key, serialized, ex=int(timeout))
        return True

    def delete(self, key, version=None):
        key = self.make_and_validate_key(key, version=version)
        return bool(self.client.delete(key))

    def add(self, key, value, timeout=None, version=None):
        key = self.make_and_validate_key(key, version=version)

        if timeout is None:
            timeout = self.default_timeout

        serialized = json.dumps(value)

        result = self.client.set(
            key,
            serialized,
            ex=int(timeout),
            nx=True
        )

        return result is not None

    def has_key(self, key, version=None):
        key = self.make_and_validate_key(key, version=version)
        return bool(self.client.exists(key))

    def close(self, **kwargs):
        pass
