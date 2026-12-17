---
id: connector-executed-rules
title: Connector executed Rules
pagination_label: Connector Executed Rules
sidebar_label: Connector Executed Rules
sidebar_position: 3
sidebar_class_name: cloudExecutedRules
keywords: ['connector', 'rules']
description: Overview of connector-executed rules.
slug: /extensibility/rules/connector-rules
tags: ['Rules']
---

**Connector-Executed Rules** or **Connector Rules** are rules that are executed in the SailPoint Identity Security virtual appliance, and they are usually extensions of the connector itself. The rules are commonly used to perform complex connector-related functions, so they are specific to only certain connectors. Because these rules execute in the virtual appliance, they do not have access to query the SailPoint Identity Security data model or fetch information from the platform. They rely instead on contextual information sent from SailPoint Identity Security. Connector-executed rules may also have managed connections provided in their contexts to support querying end systems or sources. Though these managed connections may be used, making additional connections or call-outs is not allowed.

Unlike cloud rules, connector rules do not have a rule review process. Instead, changes made with the [Connector Rule REST APIs](https://developer.sailpoint.com/docs/api/connector-rule-management) must be approved before they take effect. For more details, see [Configuration Process](#configuration-process) and [Connector Rule approval workflow](#connector-rule-approval-workflow).

## Supported connector Rules

| Rule Name | Rule Type | Source Type(s) | Purpose |
| --- | --- | --- | --- |
| [Before Creation Rule](./before_after_operation_rule.md) | [ConnectorBeforeCreate](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component before a source account is created. |
| [Before Modify Rule](./before_after_operation_rule.md) | [ConnectorBeforeModify](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component before a source account is modified. |
| [Before Delete Rule](./before_after_operation_rule.md) | [ConnectorBeforeDelete](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component before a source account is deleted. |
| [After Creation Rule](./before_after_operation_rule.md) | [ConnectorAfterCreate](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component after a source account is created. |
| [After Modify Rule](./before_after_operation_rule.md) | [ConnectorAfterModify](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component after a source account is modified. |
| [After Delete Rule](./before_after_operation_rule.md) | [ConnectorAfterDelete](./before_after_operation_rule.md) | Active Directory, Azure Active Directory | Executes PowerShell commands on the IQService component after a source account is deleted. |
| Build Map Rule | BuildMap | Delimited File | Calculates and transforms data from a parsed file during the aggregation process. _Note: This is only available for the Delimited File source type, not Generic source types._ |
| [JDBC Build Map Rule](./jdbc_build_map_rule.md) | [JDBCBuildMap](./jdbc_build_map_rule.md) | JDBC | Calculates and transforms data from a database query result during the aggregation process. It can also perform additional calls back to the database. _Note: This rule is available for the JDBC Generic source, as well as other sources that derive from the JDBC connector (e.g., Oracle EBS, PeopleSoft, etc.)_ |
| [JDBC Provision Rule](./jdbc_provision_rule.md) | [JDBCProvision](./jdbc_provision_rule.md) | JDBC | Executes database queries to perform provisioning of account and access for all account operations. |
| [SAP Build Map Rule](./sap_buildmap_rule.md) | [SAPBuildMap](./sap_buildmap_rule.md) | SAP HR, SAP | Calculates and transforms data from SAP during the aggregation process. It can also perform additional calls back to the SAP system using SAP BAPI calls. |
| [SAP HR Provisioning Modify Rule](./sap_hr_provisioning_modify_rule.md) | [SapHrOperationProvisioning](./sap_hr_provisioning_modify_rule.md) | SAP HR | Performs SAP HR modification operations during provisioning. Often used for attribute sync to custom SAP HR attributes. |
| [Web Services Before Operation Rule](./web_services_before_operation_rule.md) | [WebServiceBeforeOperationRule](./web_services_before_operation_rule.md) | Web Services | Executes before the next web-services HTTP(S) operation. Often used to calculate values. |
| [Web Services After Operation Rule](./web_services_after_operation_rule.md) | [WebServiceAfterOperationRule](./web_services_after_operation_rule.md) | Web Services | Executes after a web-services HTTP(S) operation. Often used to parse complex data. |

## Configuration process

Connector Rules are managed with the [Connector Rule REST APIs](https://developer.sailpoint.com/docs/api/connector-rule-management), which provide ability to interact with rules directly. Create and update requests are held for approval before they take effect. See [Connector Rule approval workflow](#connector-rule-approval-workflow).

| Name | Path |
| --- | --- |
| [List Connector Rules](/docs/api/get-connector-rule-list-v-1) | `GET /connector-rules/v1/` |
| [Get Connector Rule](/docs/api/get-connector-rule-v-1) | `GET /connector-rules/v1/[id]` |
| Get Pending Connector Rule Change | `GET /connector-rules/v1/[id]/draft` |
| [Create Connector Rule](/docs/api/create-connector-rule-v-1) | `POST /connector-rules/v1/` |
| [Update Connector Rule](/docs/api/put-connector-rule-v-1) | `PUT /connector-rules/v1/[id]` |
| [Delete Connector Rule](/docs/api/delete-connector-rule-v-1) | `DELETE /connector-rules/v1/[id]` |
| [Validate Connector Rule](/docs/api/test-connector-rule-v-1) | `POST /connector-rules/v1/validate` |

:::info Rate limits

Connector Rule write operations enforce tenant-level rate limits (exceeding them returns HTTP `429 Too Many Requests`):

- **Create (`POST /connector-rules`) and Delete (`DELETE /connector-rules/{id}`):** 10 requests per 20 minutes per tenant
- **Update (`PUT /connector-rules/{id}`):** 15 requests per 10 minutes per tenant
- **Import (`POST /connector-rules/import`):** 5 requests per 20 minutes per tenant

:::

<!-- REVIEW: "Get Pending Connector Rule Change" has no docs link yet. Add it once the API reference page exists. -->

## Connector Rule approval workflow

Creating or updating a connector rule does not change the live rule right away. The change is saved as a draft and must be approved first.

![Connector Rule Approval Lifecycle](../img/connector_rule_approval_lifecycle.png)

1. **Submit:** `POST /connector-rules/v1` or `PUT /connector-rules/v1/[id]` returns `202 Accepted` with the rule `id` and `status`. The live rule is not updated yet.
2. **Automated review (if applicable):** If automated review applies to the change, the draft enters `PENDING_REVIEW` before it is sent for approval.
3. **Approval:** One approval is required from an eligible approver — an individual identity who is an **Org Admin** or holds the **Privileged Action Approver** user level (governance groups are not supported). Approvers review and approve the change in **Approvals > Connector Rules** and must re-authenticate with a TOTP one-time code (organizations using SAML SSO also re-authenticate through their identity provider). Even if an organization opted out of org-wide forced TOTP, Org Admins and Privileged Action Approvers must have a TOTP authenticator registered before they can approve; inline TOTP registration is not available during approval. Reject, cancel, and reassign actions do not require TOTP.
4. **Active:** After approval, the draft becomes the active version of the rule and the draft record is removed.

### Self-approval and reviewer configuration

- **Self Approval** is disabled by default. On an unconfigured tenant, requests are routed to all Org Admins and Privileged Action Approvers except the requester.
- If a tenant has only one Org Admin and no Privileged Action Approvers and that admin submits a rule change while Self Approval is disabled, the request fails immediately (`APPROVAL_REJECTED` by `System Automation`). Add another Org Admin or assign the **Privileged Action Approver** user level, or enable **Self Approval**.
- Admins can configure reviewers or enable **Self Approval** in **Admin > Global > System Settings > Feature Settings > Approval Settings > Connector Rules**.
- When **Self Approval** is enabled, requests are assigned only to the requester (other reviewers are not assigned or notified, and reminders are turned off). Self-approval never auto-approves — the requester must still manually approve in **Approvals > Connector Rules** with an eligible role and TOTP re-authentication. Enabling Self Approval clears any previously saved reviewers; if you later disable it, you must re-add custom reviewers.

To check a pending change, call `GET /connector-rules/v1/[id]/draft`. The response contains the rule and its draft, including any approval decision and comments:

```json
{
  "rule": {
    "id": "2c91808674a2816a0174af21a6450009",
    "name": "Example WebServices Rule"
  },
  "draft": {
    "requestType": "UPDATE",
    "status": "APPROVAL_REJECTED",
    "authorId": "2c91808674a2816a0174af21a6450001",
    "created": "2026-12-10T13:50:00.000Z",
    "modified": "2026-12-10T14:05:00.000Z",
    "approval": {
      "completed": "2026-12-10T14:05:00.000Z",
      "decidedBy": "approver@example.com",
      "comments": [
        {
          "author": "approver@example.com",
          "comment": "Add error handling before the request is sent.",
          "created": "2026-12-10T14:05:00.000Z"
        }
      ]
    }
  }
}
```

Once a draft is approved, it is promoted to the active rule and deleted, so `GET /connector-rules/v1/[id]/draft` returns `404 Not Found`. Use `GET /connector-rules/v1/[id]` to verify the active rule.

### While a change is pending

- A rule can have only one pending change at a time.
- `GET /connector-rules/v1/[id]` returns the active version of the rule until the change is approved, or `404 Not Found` for a newly created rule that is still pending approval.
- A newly created rule that is still pending approval is not returned by List Connector Rules (`GET /connector-rules/v1` returns active rules only).
- `PUT` and `DELETE` requests return `400 Bad Request` (`REFERENCE_CONFLICT`) while a change is pending.
- Creating a rule with a name that already exists (active or pending) returns `400 Bad Request` (`REFERENCE_CONFLICT`).
- When connector rule changes are disabled for a tenant, all create, update, and delete requests return `400 Bad Request`.

### Draft statuses

| Status | Blocks new changes | Description |
| --- | --- | --- |
| `PENDING_REVIEW` | Yes | The draft is in automated review. |
| `PENDING_APPROVAL` | Yes | The draft is waiting for an approver. |
| `REVIEW_REJECTED` | No | Automated review rejected the draft. It was not sent for approval. |
| `APPROVAL_REJECTED` | No | An approver rejected the draft (or `System Automation` rejected it because no eligible approvers were available). See `decidedBy` and `comments`. |
| `APPROVAL_CANCELLED` | No | The change was cancelled before it was approved. |
| `APPROVAL_EXPIRED` | No | The change was not approved within the 30-day timeout and expired. |

A non-blocking draft is replaced by the next create, update, or import. Deleting the rule removes its draft.

For a step-by-step walkthrough, see [Connector Rule Approvals](../guides/connector_rule_approvals.md).

SailPoint architectural optimizations have added resiliency and protections against malformed or long-running rules. These APIs also offer built-in protection and checking against potentially harmful code. For more information, see [Rule Code Restrictions](../../rules/index.md#rule-code-restrictions).

## Connector Rule object model

```json
{
    "id": "2c91808674a2816a0174af21a6450009",
    "name": "Example WebServices Rule",
    "description": "This is just an example",
    "created": "2020-09-21T05:27:32.170Z",
    "modified": null,
    "type": "WebServiceBeforeOperationRule",
    "signature": {
        "input": [],
        "output": null
    },
    "attributes": {
        "sourceVersion": "2020-09-21 05:27:31"
    },
    "sourceCode": {
        "version": "2020-09-21 05:27:31",
        "script": "\n      import java.util.HashMap;\n      import org.json.JSONArray;\n      import org.json.JSONException;\n      import org.json.JSONObject;\n\n      import org.apache.http.HttpEntity;\n      import org.apache.http.HttpResponse;\n      import org.apache.http.client.HttpClient;\n      import org.apache.http.client.methods.HttpPost;\n      import ...
requestEndPoint.getBody().put(\"jsonBody\",requestXML); \n              }\n        }\n    }\n    log.info(\"Done Ultipro Onboarding before operation rule...\");\n    return requestEndPoint;\n"
    }
}
```

- `id` - Unique UUID that the REST APIs refers to this rule by. This is generated on creation.
- `name` - Name the user interface and references may use to refer to this rule.
- `description` - Description of the rule’s purpose or usage.
- `created` - Timestamp when the rule was created.
- `modified` - Timestamp when the rule was last modified. The default is `null`.
- `type` - Type of connector rule. For a list of supported rule types, see [Supported Connector Rules](#supported-connector-rules).
- `signature` - The list of input variables and the output variable of the rule. These can be found in the corresponding sections of the Rule Documentation. **NOTE**: Adding additional values will not bring in new variables. 
  - `input` - The list of the input variables. This can be found in the Rule documentation's Input section.
  - `output` - The output variable for the rule. This can be found the Rule documentation's Output section.
- `attributes` - List of attributes.
  - `sourceVersion` - String indicating the rule's version. Typically, this is the same as `version`.
- `sourceCode` - Object housing the actual source code that makes the rule work.
  - `version` - String indicating the rule's version. Typically, this is the same as `sourceVersion`.
  - `script` - Rule’s code the connector runs. This must be an escaped string. For help with formatting, use an escaping tool like [Escaping Tool Formatter.](/tools/escaping-tool-formatter)

## Attaching connector-related Rules to sources

Once a connector-related rule has been imported to your tenant, you must configure any sources that need to reference that rule during the desired operation. You can accomplish this configuration through the execution of an API call on the source. The following examples all use a `PATCH` operation for a partial source update, but `PUT` operations work too, as long as the entire source object model is provided.

For the `PATCH` operations, you must provide an `op` key. For new configurations, this key is typically set to `add` as the example shows, but they can be any of the following:

- `add` - Add a new value to the configuration. Use this operation if this is the first time you are setting the value, i.e. it has never been configured before.
- `replace` - Use this operation to change the existing value. Use this operation if you are updating the value, i.e. you want to change the configuration.
- `remove` - Removes a value from the configuration. Use this operation if you want to unset a value. **Caution: Removals can be destructive if the path is improperly configured. This can negatively alter your source config.**

:::caution

If a connector rule has a change pending approval, sources continue to use the active version of the rule until the change is approved.

:::

## Example API calls by Rule type

### BeforeProvisioning Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/beforeProvisioningRule",
    "value": {
      "type": "RULE",
      "id": "2c918085708c274401708c2a8a760001",
      "name": "Example Rule"
    }
  }
]
```

### AfterCreate, AfterModify, AfterDelete, BeforeCreate, BeforeModify, BeforeDelete Rules

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

:::info

The value key is a list. All available AfterCreate, AfterModify, BeforeCreate, and BeforeModify rules will need to be set in the same list.

:::

```json
[
  {
    "op": "add",
    "path": "/connectorAttributes/nativeRules",
    "value": ["Example Rule 1", "Example Rule 2"]
  }
]
```

### Correlation Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/accountCorrelationRule",
    "value": {
      "type": "RULE",
      "id": "2c9180896fc824e5016fc827ea880005",
      "name": "Example Rule"
    }
  }
]
```

### ManagerCorrelation Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "replace",
    "path": "/managerCorrelationRule",
    "value": {
      "type": "RULE",
      "id": "2c9180836fb03f35016fb05dae3b0001",
      "name": "Example Rule"
    }
  }
]
```

### BuildMap Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/connectorAttributes/buildMapRule",
    "value": "Example Rule"
  }
]
```

### JDBCBuildMap Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/connectorAttributes/buildMapRule",
    "value": "Example Rule"
  }
]
```

### JDBCProvision Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/connectorAttributes/jdbcProvisionRule",
    "value": "Example Rule"
  }
]
```

### SAP HR provisioning modify Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

```json
[
  {
    "op": "add",
    "path": "/connectorAttributes/saphrModifyProvisioningRule",
    "value": "Example Rule"
  }
]
```

### WebServiceBeforeOperation Rule

`PATCH` /v3/sources/[id]

Content-Type: `application/json-patch+json`

_Note: Replace \[\*\] with the index location of the operation the way it is configured on the source. For example, 0, 1, 2, etc. You can use a`GET`call on the source first to verify the index location prior to executing the `PATCH` call to attach the rule. This number will be 1 less than the value in "sequenceNumberForEndpoint", which is the UI Order value of this endpoint._

```json
[
  {
    "op": "replace",
    "path": "/connectorAttributes/connectionParameters/[*]/beforeRule",
    "value": "Example Rule"
  }
]
```

### WebServiceAfterOperation Rule

`PATCH` /v3/sources/[id] 

Content-Type: `application/json-patch+json`

_Note: Replace \[\*\] with the index location of the operation the way it is configured on the source. For example, 0, 1, 2, etc. You can use a `GET` call on the source first to verify the index location prior to executing the `PATCH` call to attach the rule. This number will be 1 less than the value in "sequenceNumberForEndpoint", which is the UI Order value of this endpoint._

```json
[
  {
    "op": "replace",
    "path": "/connectorAttributes/connectionParameters/[*]/afterRule",
    "value": "Example Rule"
  }
]
```
