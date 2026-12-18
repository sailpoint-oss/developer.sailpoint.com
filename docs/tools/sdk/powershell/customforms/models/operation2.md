# Operation2

# Operation2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Op** |  **Enum** [  "add",    "remove",    "replace",    "move",    "copy",    "test" ] | The operation to perform. | [required]
**Path** | **String** | JSON Pointer to the field that the operation changes. | [required]
**VarFrom** | **String** | JSON Pointer to the source field, for the `move` and `copy` operations. | [optional] 
**Value** | **AnyType** | The value to add, replace or test. Its type depends on the field at `path`; for example a string for `/description` or an object of form element keys and values for `/formData` of a form instance. | [optional] 

## Examples

- Prepare the resource
```powershell
$Operation2 = Initialize-Operation2  -Op replace `
 -Path /description `
 -VarFrom /name `
 -Value a new description
```

- Convert the resource to JSON
```powershell
$Operation2 | ConvertTo-JSON
```


[[Back to top]](#) 

