# ConnectorRuleDraftMetadataApproval

# ConnectorRuleDraftMetadataApproval

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**completed** | **(optional)** `string` | An ISO 8601 UTC timestamp when the approval ended. | [default to undefined]
**decidedBy** | **(optional)** `string` | Name of the approver who rejected the change. Only set when the status is `APPROVAL_REJECTED`. | [default to undefined]
**comments** | **(optional)** `Array<ConnectorRuleDraftComment>` | Comments made on the approval, oldest first. | [default to undefined]

