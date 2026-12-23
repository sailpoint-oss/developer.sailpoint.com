# TaskResultReference

# TaskResultReference

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | Pointer to **string** | DTO type. Always TASK_RESULT. | [optional] 
**Id** | Pointer to **string** | ID of the task result. | [optional] 
**Name** | Pointer to **NullableString** | Name of the task result. | [optional] 

## Methods

### NewTaskResultReference

`func NewTaskResultReference() *TaskResultReference`

NewTaskResultReference instantiates a new TaskResultReference object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewTaskResultReferenceWithDefaults

`func NewTaskResultReferenceWithDefaults() *TaskResultReference`

NewTaskResultReferenceWithDefaults instantiates a new TaskResultReference object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetType

`func (o *TaskResultReference) GetType() string`

GetType returns the Type field if non-nil, zero value otherwise.

### GetTypeOk

`func (o *TaskResultReference) GetTypeOk() (*string, bool)`

GetTypeOk returns a tuple with the Type field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetType

`func (o *TaskResultReference) SetType(v string)`

SetType sets Type field to given value.

### HasType

`func (o *TaskResultReference) HasType() bool`

HasType returns a boolean if a field has been set.

### GetId

`func (o *TaskResultReference) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *TaskResultReference) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *TaskResultReference) SetId(v string)`

SetId sets Id field to given value.

### HasId

`func (o *TaskResultReference) HasId() bool`

HasId returns a boolean if a field has been set.

### GetName

`func (o *TaskResultReference) GetName() string`

GetName returns the Name field if non-nil, zero value otherwise.

### GetNameOk

`func (o *TaskResultReference) GetNameOk() (*string, bool)`

GetNameOk returns a tuple with the Name field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetName

`func (o *TaskResultReference) SetName(v string)`

SetName sets Name field to given value.

### HasName

`func (o *TaskResultReference) HasName() bool`

HasName returns a boolean if a field has been set.

### SetNameNil

`func (o *TaskResultReference) SetNameNil(b bool)`

 SetNameNil sets the value for Name to be an explicit nil

### UnsetName
`func (o *TaskResultReference) UnsetName()`

UnsetName ensures that no value is present for Name, not even an explicit nil

