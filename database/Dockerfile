
FROM golang:1.27.5 AS gosu-builder

RUN git clone --depth 1 --branch 1.19 \
    https://github.com/tianon/gosu.git /src/gosu

WORKDIR /src/gosu

RUN go mod download

RUN CGO_ENABLED=0 go build -trimpath -o /out/gosu .

FROM mongo:8.3.18

COPY --from=gosu-builder /out/gosu /usr/local/bin/gosu

RUN gosu --version && gosu mongodb id

COPY init.js /docker-entrypoint-initdb.d/init.js
