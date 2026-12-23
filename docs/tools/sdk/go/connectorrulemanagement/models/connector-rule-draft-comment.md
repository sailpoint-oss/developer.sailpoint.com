# ConnectorRuleDraftComment

# ConnectorRuleDraftComment

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Author** | Pointer to **NullableString** | Name of the person who made the comment. | [optional] 
**Comment** | Pointer to **NullableString** | The comment text. | [optional] 
**Created** | Pointer to **NullableTime** | An ISO 8601 UTC timestamp when the comment was made. | [optional] 

## Methods

### NewConnectorRuleDraftComment

`func NewConnectorRuleDraftComment() *ConnectorRuleDraftComment`

NewConnectorRuleDraftComment instantiates a new ConnectorRuleDraftComment object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorRuleDraftCommentWithDefaults

`func NewConnectorRuleDraftCommentWithDefaults() *ConnectorRuleDraftComment`

NewConnectorRuleDraftCommentWithDefaults instantiates a new ConnectorRuleDraftComment object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAuthor

`func (o *ConnectorRuleDraftComment) GetAuthor() string`

GetAuthor returns the Author field if non-nil, zero value otherwise.

### GetAuthorOk

`func (o *ConnectorRuleDraftComment) GetAuthorOk() (*string, bool)`

GetAuthorOk returns a tuple with the Author field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthor

`func (o *ConnectorRuleDraftComment) SetAuthor(v string)`

SetAuthor sets Author field to given value.

### HasAuthor

`func (o *ConnectorRuleDraftComment) HasAuthor() bool`

HasAuthor returns a boolean if a field has been set.

### SetAuthorNil

`func (o *ConnectorRuleDraftComment) SetAuthorNil(b bool)`

 SetAuthorNil sets the value for Author to be an explicit nil

### UnsetAuthor
`func (o *ConnectorRuleDraftComment) UnsetAuthor()`

UnsetAuthor ensures that no value is present for Author, not even an explicit nil
### GetComment

`func (o *ConnectorRuleDraftComment) GetComment() string`

GetComment returns the Comment field if non-nil, zero value otherwise.

### GetCommentOk

`func (o *ConnectorRuleDraftComment) GetCommentOk() (*string, bool)`

GetCommentOk returns a tuple with the Comment field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComment

`func (o *ConnectorRuleDraftComment) SetComment(v string)`

SetComment sets Comment field to given value.

### HasComment

`func (o *ConnectorRuleDraftComment) HasComment() bool`

HasComment returns a boolean if a field has been set.

### SetCommentNil

`func (o *ConnectorRuleDraftComment) SetCommentNil(b bool)`

 SetCommentNil sets the value for Comment to be an explicit nil

### UnsetComment
`func (o *ConnectorRuleDraftComment) UnsetComment()`

UnsetComment ensures that no value is present for Comment, not even an explicit nil
### GetCreated

`func (o *ConnectorRuleDraftComment) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *ConnectorRuleDraftComment) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *ConnectorRuleDraftComment) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *ConnectorRuleDraftComment) HasCreated() bool`

HasCreated returns a boolean if a field has been set.

### SetCreatedNil

`func (o *ConnectorRuleDraftComment) SetCreatedNil(b bool)`

 SetCreatedNil sets the value for Created to be an explicit nil

### UnsetCreated
`func (o *ConnectorRuleDraftComment) UnsetCreated()`

UnsetCreated ensures that no value is present for Created, not even an explicit nil

