# MachineClassificationConfig

# MachineClassificationConfig

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**SourceId** | **String** | ID of the source the config belongs to. Null when no config is saved for the source yet and the API returns the default config. | [optional] [readonly] 
**Enabled** | **Boolean** | Indicates whether Classification is enabled for a Source | [optional] [default to $false]
**ClassificationMethod** |  **Enum** [  "SOURCE",    "CRITERIA" ] | Classification Method | [optional] 
**Criteria** | [**MachineClassificationCriteriaLevel1**](machine-classification-criteria-level1) |  | [optional] 
**Created** | **System.DateTime** | Date the config was created. Null when no config is saved for the source yet. | [optional] 
**Modified** | **System.DateTime** | Date the config was last updated | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineClassificationConfig = Initialize-MachineClassificationConfig  -SourceId 2c9180835d191a86015d28455b4a2329 `
 -Enabled true `
 -ClassificationMethod SOURCE `
 -Criteria null `
 -Created 2017-07-11T18:45:37.098Z `
 -Modified 2018-06-25T20:22:28.104Z
```

- Convert the resource to JSON
```powershell
$MachineClassificationConfig | ConvertTo-JSON
```


[[Back to top]](#) 

