# SourceConnectionsDtoProvisioningPoliciesInner

# SourceConnectionsDtoProvisioningPoliciesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SourceId** | **String** | ID of the source that owns the provisioning policy. | [optional] 
**SourceName** | **String** | Name of the source that owns the provisioning policy. | [optional] 
**ProvisioningPolicyName** | **String** | Name of the provisioning policy. | [optional] 
**ProvisioningPolicyUsageType** | **String** | Usage type of the provisioning policy. | [optional] 

## Examples

- Prepare the resource
```powershell
$SourceConnectionsDtoProvisioningPoliciesInner = Initialize-SourceConnectionsDtoProvisioningPoliciesInner  -SourceId 2c9180835d191a86015d28455b4a2329 `
 -SourceName Corporate Active Directory `
 -ProvisioningPolicyName Account Create Policy `
 -ProvisioningPolicyUsageType CREATE
```

- Convert the resource to JSON
```powershell
$SourceConnectionsDtoProvisioningPoliciesInner | ConvertTo-JSON
```


[[Back to top]](#) 

