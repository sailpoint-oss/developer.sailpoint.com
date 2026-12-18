# SpConfigRules

# SpConfigRules

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**takeFromTargetRules** | **(optional)** `Array<SpConfigRule>` | Rules that take the value of a path from the target object instead of the source object. Null when the object type has no such rules. | [default to undefined]
**defaultRules** | **(optional)** `Array<SpConfigRule>` | Rules that set a default value for a path in the object. Null when the object type has no default rules. | [default to undefined]
**editable** | **(optional)** `boolean` | Indicates whether the object can be edited. | [default to false]

