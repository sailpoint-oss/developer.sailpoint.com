# OrgConfig

# OrgConfig

Import this model from the entry point of its package:

```typescript
import { OrgConfig } from '@sailpoint/angular-sdk/org_config';
```

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**orgName** | **(optional)** `string` | The name of the org. | [default to undefined]
**timeZone** | **(optional)** `string` | The selected time zone which is to be used for the org.  This directly affects when scheduled tasks are executed.  Valid options can be found at /beta/org-config/valid-time-zones | [default to undefined]
**lcsChangeHonorsSourceEnableFeature** | **(optional)** `boolean` | Flag to determine whether the LCS_CHANGE_HONORS_SOURCE_ENABLE_FEATURE flag is enabled for the current org. | [default to false]
**armCustomerId** | **(optional)** `string` | ARM Customer ID | [default to undefined]
**armSapSystemIdMappings** | **(optional)** `Array<IdnSourceToArmSystem>` | A list of IDN::sourceId to ARM::systemId mappings. | [default to undefined]
**armAuth** | **(optional)** `string` | ARM authentication string | [default to undefined]
**armDb** | **(optional)** `string` | ARM database name | [default to undefined]
**armSsoUrl** | **(optional)** `string` | ARM SSO URL | [default to undefined]
**iaiEnableCertificationRecommendations** | **(optional)** `boolean` | Flag to determine whether IAI Certification Recommendations are enabled for the current org | [default to true]
**iaiEnableAccessRequestRecommendations** | **(optional)** `boolean` | Flag to determine whether IAI Access Request Recommendations are enabled for the current org. | [default to false]
**segmentationEnabled** | **(optional)** `boolean` | Flag to determine whether segmentation is enabled for the current org. | [default to false]
**segmentationScopes** | **(optional)** `Array<OrgConfigSegmentationScopesInner>` | The object types that segmentation can apply to, and whether segmentation is enabled for each type. | [default to undefined]
**harborPilotEnabled** | **(optional)** `boolean` | Flag to determine whether Harbor Pilot is enabled for the current org. | [default to false]
**naturalLanguageSearchEnabled** | **(optional)** `boolean` | Flag to determine whether natural language search is enabled for the current org. | [default to false]
**entitlementStickinessDisabled** | **(optional)** `boolean` | Flag to determine whether entitlement stickiness is disabled for the current org. | [default to false]
**nonOrgAdminsCanManageIscEntitlements** | **(optional)** `boolean` | Flag to determine whether users who are not org admins can manage Identity Security Cloud entitlements. | [default to false]
**machineAccountDiscoveryEnabled** | **(optional)** `boolean` | Flag to determine whether machine account discovery is enabled for the current org. | [default to false]
**safActivated** | **(optional)** `boolean` | Flag to determine whether SAF is activated for the current org. | [default to false]
**requestableAccessDefaultFilterConfig** | **(optional)** `OrgConfigRequestableAccessDefaultFilterConfig` |  | [default to undefined]
**revokeRequestRemovesDirectEntitlementAssignments** | **(optional)** `boolean` | Flag to determine whether a revoke access request also removes direct entitlement assignments. | [default to false]
**certificationRevokeRemovesDirectEntitlementAssignments** | **(optional)** `boolean` | Flag to determine whether a certification revocation also removes direct entitlement assignments. | [default to false]
**aiAgentDeleteRequestEnabled** | **(optional)** `boolean` | Org opt-in flag that enables AI Agent delete-at-source lifecycle requests for the current org. | [default to false]
**provisioningMaxRetries** | **(optional)** `number` | The number of times a provisioning request is retried. | [default to undefined]
**provisioningRetryThreshold** | **(optional)** `number` | The number of minutes between provisioning retries. | [default to undefined]
**provisioningStatusCheckInterval** | **(optional)** `number` | The number of minutes between status checks of a queued provisioning request. | [default to undefined]
**provisioningMaxStatusChecks** | **(optional)** `number` | The number of status checks that run before a queued provisioning request times out. | [default to undefined]
**sodReportConfigs** | **(optional)** `Array<ReportConfigDTO>` |  | [default to undefined]

