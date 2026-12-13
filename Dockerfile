# TS — LAB, container image.
#
# The base image is overridable for machines that can only reach a registry
# mirror:
#   docker build --build-arg BASE_IMAGE=docker.arvancloud.ir/oven/bun:1.3.14-debian .
ARG BASE_IMAGE=oven/bun:1

FROM ${BASE_IMAGE} AS builder
WORKDIR /app
COPY package.json bun.lock ./
# The network here can be slow and drops large tarballs, so keep the number of
# parallel requests low and give a failed run one more chance before giving up.
RUN bun install --frozen-lockfile --network-concurrency=8 \
  || bun install --frozen-lockfile --network-concurrency=4
COPY . .
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1
RUN bun run build

FROM ${BASE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=6842
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/bun.lock ./bun.lock
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.mjs ./next.config.mjs
EXPOSE 6842
CMD ["bun", "run", "start"]
