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
**licenses** | **[]Dict[str, str]** | License information for the connector. Each item maps a license key to the product flag name that the source needs (for example `integrations`). | [optional] 
**privilege_criteria** | [**[]ConnectorDetailPrivilegeCriteriaInner**](connector-detail-privilege-criteria-inner) | Recommended criteria that mark entitlements or roles of this connector as privileged. Null when the connector defines none. | [optional] 
**machine_classification_criteria** | **map[string]object** | Criteria (a tree of filter operations) used to classify accounts of this connector as machine accounts. Null when the connector defines none. | [optional] 
**feature_dependent_schema_attributes** | **str** | A JSON document, as a string, that lists schema attributes that are added when a connector feature is turned on. Null when the connector defines none. | [optional] 
**account_correlation_config** | **str** | The default account correlation configuration of the connector, as a JSON string. Null when the connector defines none. | [optional] 
**express_setup_config** | **map[string]object** | The configuration of the express source setup form of the connector. Null when the connector has no express setup. | [optional] 
**datasets** | [**[]ConnectorDetailDatasetsInner**](connector-detail-datasets-inner) | The datasets from the sp-connect connector specification, when present. Always null for connectors that are not sp-connect connectors. | [optional] 
**resources** | **[]Dict[str, object]** | The resources from the sp-connect connector specification, when present. Null for most connectors. | [optional] 
\}

## Example

```python
from sailpoint.connectors.models.connector_detail import ConnectorDetail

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
licenses=[{"integrations":"SAAM_QC"}],
privilege_criteria=[
                    sailpoint.connectors.models.connector_detail_privilege_criteria_inner.ConnectorDetail_privilegeCriteria_inner(
                        type = 'privilege_recommended', 
                        target_action = 'HIGH', 
                        version = '2025-08-06', 
                        children = [{"targetType":"group","operator":"EQUALS","property":"sAMAccountName","values":[{"value":"Domain Admins","description":"Designated administrators of the domain."}]}], )
                    ],
machine_classification_criteria={"operation":"OR","ignoreCase":false,"dataType":null,"attribute":null,"value":null,"children":[{"operation":"EQUALS","ignoreCase":false,"dataType":null,"attribute":"objectType","value":"msDS-GroupManagedServiceAccount","children":null}]},
feature_dependent_schema_attributes='{"dynamicSchemaAttributes":[{"nativeObjectType":"User","objectType":"account","items":[{"key":"managedServicesAccountAttributes","label":"Managed Services Account Attributes","type":"toggle","action":"merge"}]}]}',
account_correlation_config='{"attributeAssignments":[{"complex":false,"filterString":null,"ignoreCase":false,"matchMode":null,"operation":"EQ","property":"email","sequence":1,"value":"email"}]}',
express_setup_config={"type":"section","sectionTitle":"Connection Settings","sectionHelpMessage":"Provide the required information to connect to the source.","defaultAuthenticationMethod":"API token authentication","items":[{"key":"accesstoken","label":"API Token","required":true,"type":"secret"}]},
datasets=[
                    sailpoint.connectors.models.connector_detail_datasets_inner.ConnectorDetail_datasets_inner(
                        id = 'accounts', 
                        name = 'Accounts', 
                        type = 'account', 
                        display_attribute = 'displayName', 
                        identity_attribute = 'id', 
                        group_attribute = 'groups', 
                        attribute_references = {"manager":"users"}, 
                        schema = {"type":"object"}, )
                    ],
resources=[
                    { }
                    ]
)

```
[[Back to top]](#) 

