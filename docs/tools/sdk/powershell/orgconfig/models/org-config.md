# OrgConfig

# OrgConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**OrgName** | **String** | The name of the org. | [optional] 
**TimeZone** | **String** | The selected time zone which is to be used for the org.  This directly affects when scheduled tasks are executed.  Valid options can be found at /beta/org-config/valid-time-zones | [optional] 
**LcsChangeHonorsSourceEnableFeature** | **Boolean** | Flag to determine whether the LCS_CHANGE_HONORS_SOURCE_ENABLE_FEATURE flag is enabled for the current org. | [optional] [default to $false]
**ArmCustomerId** | **String** | ARM Customer ID | [optional] 
**ArmSapSystemIdMappings** | [**[]IdnSourceToArmSystem**](idn-source-to-arm-system) | A list of IDN::sourceId to ARM::systemId mappings. | [optional] 
**ArmAuth** | **String** | ARM authentication string | [optional] 
**ArmDb** | **String** | ARM database name | [optional] 
**ArmSsoUrl** | **String** | ARM SSO URL | [optional] 
**IaiEnableCertificationRecommendations** | **Boolean** | Flag to determine whether IAI Certification Recommendations are enabled for the current org | [optional] [default to $true]
**IaiEnableAccessRequestRecommendations** | **Boolean** | Flag to determine whether IAI Access Request Recommendations are enabled for the current org. | [optional] [default to $false]
**SegmentationEnabled** | **Boolean** | Flag to determine whether segmentation is enabled for the current org. | [optional] [default to $false]
**SegmentationScopes** | [**[]OrgConfigSegmentationScopesInner**](org-config-segmentation-scopes-inner) | The object types that segmentation can apply to, and whether segmentation is enabled for each type. | [optional] 
**HarborPilotEnabled** | **Boolean** | Flag to determine whether Harbor Pilot is enabled for the current org. | [optional] [default to $false]
**NaturalLanguageSearchEnabled** | **Boolean** | Flag to determine whether natural language search is enabled for the current org. | [optional] [default to $false]
**EntitlementStickinessDisabled** | **Boolean** | Flag to determine whether entitlement stickiness is disabled for the current org. | [optional] [default to $false]
**NonOrgAdminsCanManageIscEntitlements** | **Boolean** | Flag to determine whether users who are not org admins can manage Identity Security Cloud entitlements. | [optional] [default to $false]
**MachineAccountDiscoveryEnabled** | **Boolean** | Flag to determine whether machine account discovery is enabled for the current org. | [optional] [default to $false]
**SafActivated** | **Boolean** | Flag to determine whether SAF is activated for the current org. | [optional] [default to $false]
**RequestableAccessDefaultFilterConfig** | [**OrgConfigRequestableAccessDefaultFilterConfig**](org-config-requestable-access-default-filter-config) |  | [optional] 
**RevokeRequestRemovesDirectEntitlementAssignments** | **Boolean** | Flag to determine whether a revoke access request also removes direct entitlement assignments. | [optional] [default to $false]
**CertificationRevokeRemovesDirectEntitlementAssignments** | **Boolean** | Flag to determine whether a certification revocation also removes direct entitlement assignments. | [optional] [default to $false]
**AiAgentDeleteRequestEnabled** | **Boolean** | Org opt-in flag that enables AI Agent delete-at-source lifecycle requests for the current org. | [optional] [default to $false]
**ProvisioningMaxRetries** | **Int32** | The number of times a provisioning request is retried. | [optional] 
**ProvisioningRetryThreshold** | **Int32** | The number of minutes between provisioning retries. | [optional] 
**ProvisioningStatusCheckInterval** | **Int32** | The number of minutes between status checks of a queued provisioning request. | [optional] 
**ProvisioningMaxStatusChecks** | **Int32** | The number of status checks that run before a queued provisioning request times out. | [optional] 
**SodReportConfigs** | [**[]ReportConfigDTO**](report-config-dto) |  | [optional] 

## Examples

- Prepare the resource
```powershell
$OrgConfig = Initialize-OrgConfig  -OrgName acme-solar `
 -TimeZone America/Toronto `
 -LcsChangeHonorsSourceEnableFeature false `
 -ArmCustomerId DE38E75A-5FF6-4A65-5DC7-08D64426B09E `
 -ArmSapSystemIdMappings [{"sourceId":"2c91808c791a94e501792388b0d62659","systemId":"1556"},{"sourceId":"2_2c91808c791a94e501792388b0d62659","systemId":"21556"},{"sourceId":"3_2c91808c791a94e501792388b0d62659","systemId":"31556"}] `
 -ArmAuth epiYNTRYA2S7swisDWk1Zv4VMNgvqEjiBh5_ufuCWsma2m-5XADijqBg0ijXLby5nS6lxZNXabhGnAPGeDGc4V3jQKrhwV-UHypRLs8ZLgOjiQNus9NimS0uPdKomRW6TFWqXyfnYd-znNgbbVuwUy9GyD9ebDVJSntPastxSx7UcyGuWBqfNZYpuxKRWe_7TVY60qL55jUqyz8N4XUbbdcxdbZ0uik6ut-Bv90MKTbZexBW_PR4qcgIkaEs4kIenLyBxnGziYo7AO0tJ8bGHO8FJRkibCpAQIt7PISLo7Gg_Xf9j10dKq2YDgy4pPTvz3fE2ZHYnXCXvXFSA-vVag== `
 -ArmDb EU `
 -ArmSsoUrl https://your-arm-sso-url `
 -IaiEnableCertificationRecommendations true `
 -IaiEnableAccessRequestRecommendations true `
 -SegmentationEnabled false `
 -SegmentationScopes [{"scopeType":"ROLE","enabled":false},{"scopeType":"ACCESS_PROFILE","enabled":false},{"scopeType":"IDENTITY","enabled":false},{"scopeType":"ENTITLEMENT","enabled":false}] `
 -HarborPilotEnabled false `
 -NaturalLanguageSearchEnabled false `
 -EntitlementStickinessDisabled false `
 -NonOrgAdminsCanManageIscEntitlements false `
 -MachineAccountDiscoveryEnabled true `
 -SafActivated true `
 -RequestableAccessDefaultFilterConfig null `
 -RevokeRequestRemovesDirectEntitlementAssignments false `
 -CertificationRevokeRemovesDirectEntitlementAssignments true `
 -AiAgentDeleteRequestEnabled false `
 -ProvisioningMaxRetries 3 `
 -ProvisioningRetryThreshold 60 `
 -ProvisioningStatusCheckInterval 240 `
 -ProvisioningMaxStatusChecks 180 `
 -SodReportConfigs null
```

- Convert the resource to JSON
```powershell
$OrgConfig | ConvertTo-JSON
```


[[Back to top]](#) 

