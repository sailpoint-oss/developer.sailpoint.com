# ConnectorDetail

# ConnectorDetail


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | The connector name | [optional] 
**type** | **str** | The connector type | [optional] 
**class_name** | **str** | The connector class name | [optional] 
**script_name** | **str** | The connector script name | [optional] 
**application_xml** | **str** | The connector application xml | [optional] 
**provisioning_policies** | [**[]ProvisioningPolicyDto**](provisioning-policy-dto) | Default provisioning policies parsed from the connector application XML templates. Always an array; empty when the connector ships no templates. | [optional] 
**correlation_config_xml** | **str** | The connector correlation config xml | [optional] 
**source_config_xml** | **str** | The connector source config xml | [optional] 
**source_config** | **str** | The connector source config | [optional] 
**source_config_from** | **str** | The connector source config origin | [optional] 
**s3_location** | **str** | storage path key for this connector | [optional] 
**uploaded_files** | **[]str** | The list of uploaded files supported by the connector. If there was any executable files uploaded to thee connector. Typically this be empty as the executable be uploaded at source creation. | [optional] 
**file_upload** | **bool** | true if the source is file upload | [optional] [default to False]
**direct_connect** | **bool** | true if the source is a direct connect source | [optional] [default to False]
**translation_properties** | **map[string]object** | A map containing translation attributes by loacale key | [optional] 
**connector_metadata** | **map[string]object** | A map containing metadata pertinent to the UI to be used | [optional] 
**status** |  **Enum** [  'DEPRECATED',    'DEVELOPMENT',    'DEMO',    'RELEASED' ] | The connector status | [optional] 
**machine_classification_criteria** | **object** | Criteria from the connector that classify accounts of the source as machine accounts. This is a tree of conditions (operation, attribute, value and children). This is null when the connector has no machine classification criteria. | [optional] 
**feature_dependent_schema_attributes** | **object** | Schema attributes that the connector adds when some features are enabled, as configured in the connector. This is null when the connector has none. | [optional] 
**express_setup_config** | **object** | Express setup configuration of the connector. This is null when the connector has no express setup. | [optional] 
**account_correlation_config** | **str** | Default account correlation configuration of the connector. This is null when the connector has no default account correlation configuration. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.connector_detail import ConnectorDetail

connector_detail = ConnectorDetail(
name='name',
type='ServiceNow',
class_name='class name',
script_name='servicenow',
application_xml='<?xml version='1.0' encoding='UTF-8'?>
<!DOCTYPE Application PUBLIC "sailpoint.dtd" "sailpoint.dtd">
<Application connector="sailpoint.connector.OpenConnectorAdapter" name="custom Atlassian Suite - Cloud" type="custom Atlassian Suite - Cloud"/>
',
provisioning_policies=[{"name":"Account","description":"Create Account Profile","usageType":"CREATE","fields":[{"name":"distinguishedName","transform":{"type":"identityAttribute","attributes":{"name":"email"}},"attributes":{},"isRequired":true,"type":"string","isMultiValued":false}]}],
correlation_config_xml='<?xml version='1.0' encoding='UTF-8'?>
<!-- Copyright (C) 2021 SailPoint Technologies, Inc.  All rights reserved. -->

<!DOCTYPE CorrelationConfig PUBLIC "sailpoint.dtd" "sailpoint.dtd">

<CorrelationConfig name="custom Atlassian Suite - Cloud Account Correlation Config">
	<AttributeAssignments>
		<Filter operation="EQ" property="email" value="mail"/>
		<Filter operation="EQ" property="empId" value="employeeNumber"/>
		<Filter operation="EQ" property="displayName" value="cn"/>
	</AttributeAssignments>
</CorrelationConfig>
',
source_config_xml='<?xml version="1.0" encoding="UTF-8" standalone="no"?><!-- Copyright (C) 2023 SailPoint Technologies, Inc.  All rights reserved. --><Form xmlns="http://www.sailpoint.com/xsd/sailpoint_form_2_0.xsd" connectorName="custom Atlassian Suite - Cloud" directConnect="true" fileUpload="true" name="Custom Atlassian Suite - Cloud" status="released" type="SourceConfig">
    <BaseConfig>
        <Field maxFiles="10" maxSize="300" name="fileUpload" supportedExtensions="jar" type="fileupload" validateJSON="false"/>
    </BaseConfig>
  

 
</Form>',
source_config='<?xml version="1.0" encoding="UTF-8" standalone="no"?><!-- Copyright (C) 2023 SailPoint Technologies, Inc.  All rights reserved. --><Form xmlns="http://www.sailpoint.com/xsd/sailpoint_form_2_0.xsd" connectorName="custom Atlassian Suite - Cloud" directConnect="true" fileUpload="true" name="Custom Atlassian Suite - Cloud" status="released" type="SourceConfig">
    <BaseConfig>
        <Field maxFiles="10" maxSize="300" name="fileUpload" supportedExtensions="jar" type="fileupload" validateJSON="false"/>
    </BaseConfig>
  

 
</Form>',
source_config_from='sp-connect',
s3_location='custom-connector/scriptname',
uploaded_files=["pod/org/connectorFiles/testconnector/test1.jar"],
file_upload=True,
direct_connect=True,
translation_properties={"de":"# Copyright (C) 2024 SailPoint Technologies, Inc.  All rights reserved.\n# DO NOT EDIT. This file is generated by \"sailpointTranslate\" command.\nmenuLabel_ConnectionSettings=Verbindungseinstellungen\nmenuLabel_AggregationSettings=Aggregationseinstellungen\nsectionLabel_AuthenticationSettings=Verbindungseinstellungen\nsectionLabel_AggregationSettings=Aggregationseinstellungen\nsectionInfo_AuthenticationSettings=Konfigurieren Sie eine direkte Verbindung zwischen der Quelle Delinea Secret Server On-Premise und IdentityNow.<br><br>Geben Sie bei <strong>Zeit\\u00fcberschreitung bei Verbindung</strong> die maximal erlaubte Zeitdauer (in Minuten) f\\u00fcr die Verbindung von IdentityNow mit der Quelle ein.<br><br>Geben Sie die <strong>Host-URL</strong> der Delinea-SCIM-Serverquelle ein.<br><br>Geben Sie den <strong>API-Token</strong> der Quelle zur Authentifizierung ein.\nsectionInfo_AggregationSettings=Geben Sie die Einstellungen f\\u00fcr Ihre Aggregation an.<br><br>Geben Sie in das Feld  <strong>Seitengr\\u00f6\\u00dfe</strong> die Anzahl an Kontoeintr\\u00e4gen ein, die auf einer einzelnen Seite aggregiert werden sollen, wenn gro\\u00dfe Datens\\u00e4tze durchlaufen werden.<br>\\n<br>Geben Sie im <strong>Kontofilter</strong> die Bedingungen f\\u00fcr den Kontofilter an. Beispiel: userName sw \"S\"<br><br>Geben Sie im <strong>Gruppenfilter</strong> die Gruppenfilterbedingungen an. Beispiel: displayName sw \"S\".\nplaceHolder_accAggregation=userName sw \"S\"\nplaceHolder_grpAggregation=displayName sw \"S\"\nplaceHolder_host=https://{Delinea_SCIM_Server_host}/v2\ndocLinkLabel_AuthenticationSettings=Mehr \\u00fcber Verbindungseinstellungen\ndocLinkLabel_Filters=Mehr \\u00fcber Konto- und Gruppenfilter\nHostURL=Host-URL\nConnectionTimeout=Zeit\\u00fcberschreitung bei Verbindung\nAPI_TOKEN=API-Token\nJSONPathMapping=JSON-Path-Attribut-Mapping\nFilterConditionForAccounts=Kontofilter\nFilterConditionForGroups=Gruppenfilter\nPage_Size=Seitengr\\u00f6\\u00dfe\nSchemaAttribute=Schema-Attribut\nJSONpath=JSON-Pfad\nShortDesc=Das Integrationsmodul IdentityNow f\\u00fcr Delinea Secret Server On-Premise bietet die M\\u00f6glichkeit einer tiefen Governance f\\u00fcr Konten und Gruppen. Es unterst\\u00fctzt au\\u00dferdem das End-to-End-Lebenszyklus-Management."},
connector_metadata={"supportedUI":"EXTJS","platform":"ccg","shortDesc":"connector description"},
status='RELEASED',
machine_classification_criteria={"operation":"OR","ignoreCase":false,"dataType":null,"attribute":null,"value":null,"children":[{"operation":"EQUALS","ignoreCase":false,"dataType":null,"attribute":"objectType","value":"msDS-ManagedServiceAccount","children":null}]},
feature_dependent_schema_attributes={"dynamicSchemaAttributes": [{"nativeObjectType": "User", "attributes": []}]},
express_setup_config=,
account_correlation_config=''
)

```
[[Back to top]](#) 

