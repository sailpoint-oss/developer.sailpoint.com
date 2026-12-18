# Scope

# Scope

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Scope** | **ScopeType** |  | [optional] 
**Visibility** | **ScopeVisibilityType** |  | [optional] 
**ScopeFilter** | [**VisibilityCriteria**](visibility-criteria) | The filter that selects the objects of the scope. `null` when the visibility is not `FILTER`. | [optional] 
**ScopeSelection** | [**[]Ref**](ref) | The objects selected for the scope. `null` when the visibility is not `SELECTION`. | [optional] 

## Examples

- Prepare the resource
```powershell
$Scope = Initialize-Scope  -Scope null `
 -Visibility null `
 -ScopeFilter null `
 -ScopeSelection [{"type":"IDENTITY","id":"29cb6c061da843ea8be4b3125f248f2a"},{"type":"IDENTITY","id":"f7b1b8a35fed4fd4ad2982014e137e19"}]
```

- Convert the resource to JSON
```powershell
$Scope | ConvertTo-JSON
```


[[Back to top]](#) 

