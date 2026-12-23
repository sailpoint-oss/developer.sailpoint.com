# JITTicketValidateReferenceRequest

# JITTicketValidateReferenceRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**spsParameterId** | **(optional)** `string` | Parameter Storage parameter id to check. Blank or omitted makes the result invalid. | [default to undefined]
**spsReferenceId** | **(optional)** `string` | Existing Parameter Storage reference id. When set, the service rejects a reference already linked to a ticket config for this tenant. When both this and certificate are set, the service also reads the parameter from Parameter Storage.  | [default to undefined]
**certificate** | **(optional)** `string` | Certificate used to read the Parameter Storage reference. Used together with spsReferenceId. | [default to undefined]

