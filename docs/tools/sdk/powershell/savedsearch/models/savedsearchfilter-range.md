# SavedsearchfilterRange

# SavedsearchfilterRange

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Lower** | [**Bound**](bound) | The lower bound of the range. This is null when the range has no lower bound. | [optional] 
**Upper** | [**Bound**](bound) | The upper bound of the range. This is null when the range has no upper bound. | [optional] 

## Examples

- Prepare the resource
```powershell
$SavedsearchfilterRange = Initialize-SavedsearchfilterRange  -Lower null `
 -Upper null
```

- Convert the resource to JSON
```powershell
$SavedsearchfilterRange | ConvertTo-JSON
```


[[Back to top]](#) 

