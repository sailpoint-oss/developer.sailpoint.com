# MachineIdentityDailyCountMetric

# MachineIdentityDailyCountMetric

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**EntityType** |  **Enum** [  "machine_identity",    "machine_account",    "capability",    "credential",    "credential_secret" ] | Entity type the counts apply to. `credential_secret` metrics come from Entro and are returned only when Entro credential counts are enabled for the tenant. | [optional] 
**SubType** | **String** | Subtype the counts apply to. `UNKNOWN` is used for entities that have no subtype. | [optional] 
**TotalCount** | **Int64** | Number of entities of this type and subtype that existed on the day. | [optional] 
**CreatedCount** | **Int64** | Number of entities of this type and subtype created on the day. Null when the source does not report creations, for example for `credential_secret`. | [optional] 
**CreatedCount30d** | **Int64** | Number of entities of this type and subtype created in the 30 days ending on the day. Null when the source does not report creations, for example for `credential_secret`. | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineIdentityDailyCountMetric = Initialize-MachineIdentityDailyCountMetric  -EntityType machine_identity `
 -SubType AI Agent `
 -TotalCount 412 `
 -CreatedCount 3 `
 -CreatedCount30d 37
```

- Convert the resource to JSON
```powershell
$MachineIdentityDailyCountMetric | ConvertTo-JSON
```


[[Back to top]](#) 

