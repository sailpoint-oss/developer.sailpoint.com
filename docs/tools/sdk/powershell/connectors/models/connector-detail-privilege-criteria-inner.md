# ConnectorDetailPrivilegeCriteriaInner

# ConnectorDetailPrivilegeCriteriaInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | The kind of privilege criteria. | [optional] 
**TargetAction** | **String** | The privilege level to assign when the criteria match. | [optional] 
**Version** | **String** | The version of the criteria definition. | [optional] 
**Children** | **[]System.Collections.Hashtable** | The criteria conditions. Each condition names a target type, a property, an operator and values. | [optional] 

## Examples

- Prepare the resource
```powershell
$ConnectorDetailPrivilegeCriteriaInner = Initialize-ConnectorDetailPrivilegeCriteriaInner  -Type privilege_recommended `
 -TargetAction HIGH `
 -Version 2025-08-06 `
 -Children [{"targetType":"group","operator":"EQUALS","property":"sAMAccountName","values":[{"value":"Domain Admins","description":"Designated administrators of the domain."}]}]
```

- Convert the resource to JSON
```powershell
$ConnectorDetailPrivilegeCriteriaInner | ConvertTo-JSON
```


[[Back to top]](#) 

