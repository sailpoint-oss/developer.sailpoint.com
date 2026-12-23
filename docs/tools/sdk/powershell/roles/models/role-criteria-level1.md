# RoleCriteriaLevel1

# RoleCriteriaLevel1

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Operation** | **RoleCriteriaOperation** |  | [optional] 
**Key** | [**RoleCriteriaKey**](role-criteria-key) |  | [optional] 
**StringValue** | **String** | String value to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. If this criteria is a leaf node, that is, if the operation is one of EQUALS, NOT_EQUALS, CONTAINS, DOES_NOT_CONTAIN, STARTS_WITH, or ENDS_WITH, this field is required. Otherwise, specifying it is an error. | [optional] 
**Values** | **[]String** | List of values to test the Identity attribute, Account attribute, or Entitlement specified in the key w/r/t the specified operation. Use either this field or stringValue for a leaf node, not both. More than one value is allowed only with the EQUALS operation, and the criteria then matches any of the values. It is null when stringValue is used and for AND and OR nodes. | [optional] 
**Children** | [**[]RoleCriteriaLevel2**](role-criteria-level2) | Array of child criteria. Required if the operation is AND or OR, otherwise it must be left null. A maximum of three levels of criteria are supported, including leaf nodes. Additionally, AND nodes can only be children or OR nodes and vice-versa. | [optional] 

## Examples

- Prepare the resource
```powershell
$RoleCriteriaLevel1 = Initialize-RoleCriteriaLevel1  -Operation null `
 -Key null `
 -StringValue carlee.cert1c9f9b6fd@mailinator.com `
 -Values ["Engineering","Product"] `
 -Children null
```

- Convert the resource to JSON
```powershell
$RoleCriteriaLevel1 | ConvertTo-JSON
```


[[Back to top]](#) 

