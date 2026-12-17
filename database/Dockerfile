FROM postgres:17-alpine

RUN apk add --no-cache su-exec \
    && rm -f /usr/local/bin/gosu \
    && ln -s /sbin/su-exec /usr/local/bin/gosu

COPY init.sql /docker-entrypoint-initdb.d/init.sql