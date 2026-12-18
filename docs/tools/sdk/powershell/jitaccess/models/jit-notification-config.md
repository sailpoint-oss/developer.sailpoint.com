# JITNotificationConfig

# JITNotificationConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Notification configuration id. | [required]
**Type** | **String** | Record type stored on the notification config. New rows use notification. | [required]
**SubType** | **String** | Notification kind. Canonical values are activationReady, activationExtended, activationFailed, activationEndingSoon, and activationDeactivated. The service also persists other strings.  | [required]
**SendTo** | **[]String** | Recipient roles. Known values are user, userManager, policyOwner, entitlementOwner, sourceOwner, identity, and governanceGroup. Unknown values are stored and ignored when mail is sent.  | [required]
**Identities** | **[]String** | Identity ids used when sendTo contains identity. | [optional] 
**GovernanceGroups** | **[]String** | Governance group ids used when sendTo contains governanceGroup. | [optional] 
**Enabled** | **Boolean** | Send toggle. Explicit false suppresses the notification. True means the notification is sent. A stored row with no value is returned as true.  | [optional] [default to $true]
**CreatedAt** | **System.DateTime** | Time the row was created (ISO-8601). | [optional] 
**UpdatedAt** | **System.DateTime** | Time the row was last updated (ISO-8601). | [optional] 

## Examples

- Prepare the resource
```powershell
$JITNotificationConfig = Initialize-JITNotificationConfig  -Id 8a9b0c1d-2e3f-4a5b-6c7d-8e9f0a1b2c3d `
 -Type notification `
 -SubType activationReady `
 -SendTo ["user","userManager"] `
 -Identities ["2c9180837dfe6949017e208e25967b22"] `
 -GovernanceGroups ["7c2e1b44-1d0a-4f6e-9b3c-5a8d0e1f2468"] `
 -Enabled true `
 -CreatedAt 2026-01-15T18:30Z `
 -UpdatedAt 2026-01-15T18:30Z
```

- Convert the resource to JSON
```powershell
$JITNotificationConfig | ConvertTo-JSON
```


[[Back to top]](#) 

