# Savedsearchfilter

# Savedsearchfilter

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "OR",    "EXISTS",    "RANGE",    "TERMS",    "TEXT" ] | Type of the filter. Additional values may be added in the future without notice. | [optional] 
**Filters** | [**[]Savedsearchfilter**](savedsearchfilter) | Filters that are combined by an `OR` filter. This is null for other filter types. | [optional] 
**Range** | [**SavedsearchfilterRange**](savedsearchfilter-range) |  | [optional] 
**Terms** | **[]String** | The terms to be filtered. This is null when the filter type is not `TERMS`. | [optional] 
**MatchAny** | **Boolean** | Indicates whether a document matches when it matches any of the terms. | [optional] [default to $false]
**Exclude** | **Boolean** | Indicates if the filter excludes results. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$Savedsearchfilter = Initialize-Savedsearchfilter  -Type RANGE `
 -Filters null `
 -Range null `
 -Terms ["HR Employees","Corporate Active Directory"] `
 -MatchAny false `
 -Exclude false
```

- Convert the resource to JSON
```powershell
$Savedsearchfilter | ConvertTo-JSON
```


[[Back to top]](#) 

