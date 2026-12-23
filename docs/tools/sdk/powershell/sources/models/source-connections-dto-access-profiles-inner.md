# SourceConnectionsDtoAccessProfilesInner

# SourceConnectionsDtoAccessProfilesInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Access profile ID. | [optional] 
**Name** | **String** | Access profile name. | [optional] 
**Description** | **String** | Access profile description. | [optional] 
**Enabled** | **Boolean** | True if the access profile is enabled. | [optional] [default to $false]
**Requestable** | **Boolean** | True if the access profile can be requested. | [optional] [default to $false]
**Owner** | **map[string]AnyType** | Reference to the owner identity of the access profile. | [optional] 
**Source** | **map[string]AnyType** | Reference to the source of the access profile. | [optional] 
**Created** | **System.DateTime** | Date-time when the access profile was created. | [optional] 
**Modified** | **System.DateTime** | Date-time when the access profile was last modified. | [optional] 

## Examples

- Prepare the resource
```powershell
$SourceConnectionsDtoAccessProfilesInner = Initialize-SourceConnectionsDtoAccessProfilesInner  -Id 251de6d43a0943159a054a2d5aff915b `
 -Name Corporate Directory Access `
 -Description Access to the corporate directory. `
 -Enabled true `
 -Requestable false `
 -Owner {"type":"IDENTITY","id":"2c918085840ffd5201841b62859f2d1f","name":"John Doe"} `
 -Source {"type":"SOURCE","id":"2c91808779ecf55c0179f11698a03905","name":"Active Directory"} `
 -Created 2025-01-14T14:50:51.437243Z `
 -Modified 2025-01-14T15:00:32.490286Z
```

- Convert the resource to JSON
```powershell
$SourceConnectionsDtoAccessProfilesInner | ConvertTo-JSON
```


[[Back to top]](#) 

