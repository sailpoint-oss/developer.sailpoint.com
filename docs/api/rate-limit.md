---
id: rate-limit
title: Rate Limiting
pagination_label: Rate Limiting
sidebar_label: Rate Limiting
sidebar_position: 6
sidebar_class_name: rateLimit
keywords: ['rate limit']
description: SailPoint Identity Security API rate limits.
tags: ['Rate Limit']
---

## Rate Limits

### Current default (API gateway)

There is a default rate limit of 100 requests per `client_id` and API version per 10 seconds for traffic through 
the API gateway. The default rate limit is the same across all API versions, but is applied to each API version
separately. If you exceed the rate limit, expect the following response from the API:

**HTTP Status Code**: 429 Too Many Requests

**Headers**:

- **Retry-After**: [seconds to wait before rate limit resets]

:::info

Specific APIs may have different rate limiting. Refer to their specifications for this information.

:::

:::note

SailPoint may throttle, suspend, or otherwise restrict API requests, including below the default rate limit described on this page or the rate limit shown on a specific API's page, if it detects unusual or suspicious activity, such as suspected abuse, potential security threats, or activity that may violate your agreement with SailPoint.

:::

:::tip What changed

Gateway rate limiting now keys off **`client_id`** and API version (still **100 requests per 10 seconds** by default). 
Earlier documentation described the same ceiling per **`access_token`**. Plan retries and concurrency around **`client_id`** so
your behavior matches how the gateway enforces limits.

:::
