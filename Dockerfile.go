# ---- etapa de compilación ----
FROM golang:1.26 AS build
WORKDIR /src

# Primero las dependencias: si go.mod no cambia, Docker reusa esta capa
# y no vuelve a descargar todo en cada build.
COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Qué binario compilar: cmd/api o cmd/checker. Lo define el compose.
ARG TARGET=api
RUN CGO_ENABLED=0 go build -o /app ./cmd/${TARGET}

# ---- etapa final ----
# "distroless" trae sólo lo mínimo para correr el binario. Nada de shell,
# nada de paquetes de más. La imagen queda chica y con menos superficie de ataque.
FROM gcr.io/distroless/static-debian12
COPY --from=build /app /app
ENTRYPOINT ["/app"]