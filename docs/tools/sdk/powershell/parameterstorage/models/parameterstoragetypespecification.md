# Parameterstoragetypespecification

# Parameterstoragetypespecification

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The ID of the parameter type. | [required]
**Label** | **String** | The display name of the parameter type, in the language of the request. | [required]
**PrimaryField** | **String** | The name of the public field that identifies a parameter of this type. | [required]
**Fields** | [**[]Parameterstoragefieldspecification**](parameterstoragefieldspecification) | The fields that a parameter of this type stores. | [required]
**NeedsLicense** | **String** | The license that the tenant needs to use this parameter type. Not present when no license is needed. | [optional] 
**NeedsFeatureFlag** | **String** | The feature flag that must be on to use this parameter type. Not present when no feature flag is needed. | [optional] 
**ManagedByConsumer** | **String** | The consumer that manages parameters of this type. Not present when users manage the parameters. | [optional] 

## Examples

- Prepare the resource
```powershell
$Parameterstoragetypespecification = Initialize-Parameterstoragetypespecification  -Id 1.1 `
 -Label Credential `
 -PrimaryField username `
 -Fields null `
 -NeedsLicense idn:machine-identity-security `
 -NeedsFeatureFlag PRVLGPAM-2117_PARAMETER_STORAGE_ENABLE_MIS_EXTENSION `
 -ManagedByConsumer provisioner
```

- Convert the resource to JSON
```powershell
$Parameterstoragetypespecification | ConvertTo-JSON
```


[[Back to top]](#) 

