# SourceConnectionsDto

# SourceConnectionsDto

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**IdentityProfiles** | [**[]IdentityProfilesConnections**](identity-profiles-connections) | The IdentityProfile attached to this source | [optional] 
**CredentialProfiles** | **[]String** | Name of the CredentialProfile attached to this source | [optional] 
**SourceAttributes** | **[]String** | The attributes attached to this source | [optional] 
**MappingProfiles** | **[]String** | The profiles attached to this source | [optional] 
**DependentCustomTransforms** | [**[]TransformRead**](transform-read) | A list of custom transforms associated with this source. A transform will be considered associated with a source if any attributes of the transform specify the source as the sourceName. | [optional] 
**DependentApps** | [**[]DependantAppConnections**](dependant-app-connections) |  | [optional] 
**MissingDependents** | [**[]DependantConnectionsMissingDto**](dependant-connections-missing-dto) | Dependencies that could not be checked, with the reason. This is null when every dependency was checked. | [optional] 
**AccessProfiles** | **[]SourceConnectionsDtoAccessProfilesInner** | Access profiles that use entitlements of this source. | [optional] 
**PendingCisTasks** | **[]String** | Pending tasks in the identity cube store (CIS) that use this source. This is null when the pending tasks were not checked. | [optional] 
**ProvisioningPolicies** | [**[]SourceConnectionsDtoProvisioningPoliciesInner**](source-connections-dto-provisioning-policies-inner) | Provisioning policies of other sources that refer to this source. | [optional] 
**ActiveCertifications** | **[]String** | IDs of active certifications that contain items of this source. This is null when the active certifications were not checked; missingDependents then tells why. | [optional] 

## Examples

- Prepare the resource
```powershell
$SourceConnectionsDto = Initialize-SourceConnectionsDto  -IdentityProfiles null `
 -CredentialProfiles null `
 -SourceAttributes null `
 -MappingProfiles ["ODS-AD-Profile","ODS-Profile2"] `
 -DependentCustomTransforms [{"id":"61190eae-290b-4335-aeb8-7335f1fd99cb","name":"Split Transform","type":"split","attributes":{"delimiter":"-","index":1,"input":{"attributes":{"sourceName":"Example CSV Source","attributeName":"last_name"},"type":"accountAttribute"}},"internal":false}] `
 -DependentApps null `
 -MissingDependents null `
 -AccessProfiles null `
 -PendingCisTasks [] `
 -ProvisioningPolicies null `
 -ActiveCertifications ["2c9180835d191a86015d28455b4a2329"]
```

- Convert the resource to JSON
```powershell
$SourceConnectionsDto | ConvertTo-JSON
```


[[Back to top]](#) 

