-- AURA ClinicOS v6.1 canonical Azure PostgreSQL physical data model.
-- Normative schema for Codex. No addendum, duplicate table, or target-dialect placeholder semantics.
-- All tables are tenant-scoped where operationally relevant and use immutable audit/source metadata.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE SCHEMA IF NOT EXISTS aura;


CREATE OR REPLACE FUNCTION aura.set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  NEW.row_version = COALESCE(OLD.row_version, 0) + 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS aura.tenant (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  legal_name TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  azure_tenant_id TEXT,
  data_region TEXT,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_tenant_azure_tenant_id ON aura.tenant(azure_tenant_id) WHERE azure_tenant_id IS NOT NULL;
DROP TRIGGER IF EXISTS trg_tenant_updated_at ON aura.tenant;
CREATE TRIGGER trg_tenant_updated_at BEFORE UPDATE ON aura.tenant FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.site (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  name TEXT NOT NULL,
  npi TEXT,
  tax_id TEXT,
  timezone TEXT NOT NULL DEFAULT 'America/New_York',
  status TEXT NOT NULL DEFAULT 'active',
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_site_tenant ON aura.site(tenant_id);
DROP TRIGGER IF EXISTS trg_site_updated_at ON aura.site;
CREATE TRIGGER trg_site_updated_at BEFORE UPDATE ON aura.site FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.user_account (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  entra_object_id TEXT,
  display_name TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_user_account_tenant ON aura.user_account(tenant_id);
DROP TRIGGER IF EXISTS trg_user_account_updated_at ON aura.user_account;
CREATE TRIGGER trg_user_account_updated_at BEFORE UPDATE ON aura.user_account FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.role (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_role_tenant ON aura.role(tenant_id);
DROP TRIGGER IF EXISTS trg_role_updated_at ON aura.role;
CREATE TRIGGER trg_role_updated_at BEFORE UPDATE ON aura.role FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.patient (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  ehr_patient_id TEXT,
  legal_name TEXT,
  preferred_name TEXT,
  date_of_birth DATE,
  language TEXT,
  communication_preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
  sensitivity_classification TEXT NOT NULL DEFAULT 'phi',
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_patient_tenant ON aura.patient(tenant_id);
CREATE INDEX IF NOT EXISTS idx_patient_ehr_patient_id ON aura.patient(tenant_id, ehr_patient_id) WHERE ehr_patient_id IS NOT NULL;
DROP TRIGGER IF EXISTS trg_patient_updated_at ON aura.patient;
CREATE TRIGGER trg_patient_updated_at BEFORE UPDATE ON aura.patient FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.appointment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  ehr_appointment_id TEXT,
  scheduled_start TIMESTAMPTZ,
  scheduled_end TIMESTAMPTZ,
  visit_type TEXT,
  status TEXT NOT NULL DEFAULT 'scheduled',
  readiness_label TEXT,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_appointment_tenant ON aura.appointment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_appointment_patient ON aura.appointment(patient_id);
DROP TRIGGER IF EXISTS trg_appointment_updated_at ON aura.appointment;
CREATE TRIGGER trg_appointment_updated_at BEFORE UPDATE ON aura.appointment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.visit (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  ehr_encounter_id TEXT,
  status TEXT NOT NULL DEFAULT 'planned',
  current_state TEXT,
  readiness_score NUMERIC(5,2),
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_visit_tenant ON aura.visit(tenant_id);
CREATE INDEX IF NOT EXISTS idx_visit_patient ON aura.visit(patient_id);
DROP TRIGGER IF EXISTS trg_visit_updated_at ON aura.visit;
CREATE TRIGGER trg_visit_updated_at BEFORE UPDATE ON aura.visit FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.source_link (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  patient_id UUID REFERENCES aura.patient(id),
  visit_id UUID REFERENCES aura.visit(id),
  source_system TEXT NOT NULL,
  source_record_id TEXT NOT NULL,
  source_url TEXT,
  retrieved_at TIMESTAMPTZ,
  confidence_score NUMERIC(5,2),
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_source_link_tenant ON aura.source_link(tenant_id);
CREATE INDEX IF NOT EXISTS idx_source_link_patient ON aura.source_link(patient_id);
CREATE INDEX IF NOT EXISTS idx_source_link_visit ON aura.source_link(visit_id);
DROP TRIGGER IF EXISTS trg_source_link_updated_at ON aura.source_link;
CREATE TRIGGER trg_source_link_updated_at BEFORE UPDATE ON aura.source_link FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  visit_id UUID REFERENCES aura.visit(id),
  actor_user_id UUID REFERENCES aura.user_account(id),
  action TEXT NOT NULL,
  target_type TEXT,
  target_id UUID,
  reason TEXT,
  correlation_id UUID,
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_audit_log_tenant ON aura.audit_log(tenant_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_patient ON aura.audit_log(patient_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_visit ON aura.audit_log(visit_id);
DROP TRIGGER IF EXISTS trg_audit_log_updated_at ON aura.audit_log;
CREATE TRIGGER trg_audit_log_updated_at BEFORE UPDATE ON aura.audit_log FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.event_store (
  event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  schema_version TEXT NOT NULL,
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  visit_id UUID REFERENCES aura.visit(id),
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  correlation_id UUID NOT NULL,
  causation_id UUID,
  source_system TEXT NOT NULL,
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  idempotency_key TEXT NOT NULL,
  UNIQUE (tenant_id, idempotency_key)
);
CREATE INDEX IF NOT EXISTS idx_event_store_tenant_time ON aura.event_store(tenant_id, occurred_at);

CREATE TABLE IF NOT EXISTS aura.ai_output (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  patient_id UUID REFERENCES aura.patient(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT,
  agent_name TEXT,
  model_version TEXT,
  prompt_version TEXT,
  risk_level TEXT NOT NULL,
  review_status TEXT NOT NULL DEFAULT 'draft',
  output_json JSONB NOT NULL,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2),
  approved_by UUID REFERENCES aura.user_account(id),
  approved_at TIMESTAMPTZ,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_ai_output_tenant ON aura.ai_output(tenant_id);
CREATE INDEX IF NOT EXISTS idx_ai_output_patient ON aura.ai_output(patient_id);
CREATE INDEX IF NOT EXISTS idx_ai_output_visit ON aura.ai_output(visit_id);
DROP TRIGGER IF EXISTS trg_ai_output_updated_at ON aura.ai_output;
CREATE TRIGGER trg_ai_output_updated_at BEFORE UPDATE ON aura.ai_output FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.rule_version (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  module_code TEXT NOT NULL,
  rule_type TEXT NOT NULL,
  name TEXT NOT NULL,
  version TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  effective_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  owner_user_id UUID REFERENCES aura.user_account(id),
  rule_json JSONB NOT NULL,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_by UUID,
  updated_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_rule_version_tenant ON aura.rule_version(tenant_id);
DROP TRIGGER IF EXISTS trg_rule_version_updated_at ON aura.rule_version;
CREATE TRIGGER trg_rule_version_updated_at BEFORE UPDATE ON aura.rule_version FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_tenant (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'Tenant',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_tenant_tenant ON aura.m00_tenant(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_tenant_patient ON aura.m00_tenant(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_tenant_visit ON aura.m00_tenant(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_tenant_status ON aura.m00_tenant(status);
CREATE INDEX IF NOT EXISTS idx_m00_tenant_owner ON aura.m00_tenant(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_tenant_updated_at ON aura.m00_tenant;
CREATE TRIGGER trg_m00_tenant_updated_at BEFORE UPDATE ON aura.m00_tenant FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_site (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'Site',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_site_tenant ON aura.m00_site(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_site_patient ON aura.m00_site(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_site_visit ON aura.m00_site(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_site_status ON aura.m00_site(status);
CREATE INDEX IF NOT EXISTS idx_m00_site_owner ON aura.m00_site(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_site_updated_at ON aura.m00_site;
CREATE TRIGGER trg_m00_site_updated_at BEFORE UPDATE ON aura.m00_site FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_service_line (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'ServiceLine',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_service_line_tenant ON aura.m00_service_line(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_service_line_patient ON aura.m00_service_line(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_service_line_visit ON aura.m00_service_line(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_service_line_status ON aura.m00_service_line(status);
CREATE INDEX IF NOT EXISTS idx_m00_service_line_owner ON aura.m00_service_line(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_service_line_updated_at ON aura.m00_service_line;
CREATE TRIGGER trg_m00_service_line_updated_at BEFORE UPDATE ON aura.m00_service_line FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_care_pod (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'CarePod',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_care_pod_tenant ON aura.m00_care_pod(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_care_pod_patient ON aura.m00_care_pod(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_care_pod_visit ON aura.m00_care_pod(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_care_pod_status ON aura.m00_care_pod(status);
CREATE INDEX IF NOT EXISTS idx_m00_care_pod_owner ON aura.m00_care_pod(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_care_pod_updated_at ON aura.m00_care_pod;
CREATE TRIGGER trg_m00_care_pod_updated_at BEFORE UPDATE ON aura.m00_care_pod FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_feature_flag (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'FeatureFlag',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_feature_flag_tenant ON aura.m00_feature_flag(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_feature_flag_patient ON aura.m00_feature_flag(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_feature_flag_visit ON aura.m00_feature_flag(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_feature_flag_status ON aura.m00_feature_flag(status);
CREATE INDEX IF NOT EXISTS idx_m00_feature_flag_owner ON aura.m00_feature_flag(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_feature_flag_updated_at ON aura.m00_feature_flag;
CREATE TRIGGER trg_m00_feature_flag_updated_at BEFORE UPDATE ON aura.m00_feature_flag FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_configuration_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'ConfigurationProfile',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_configuration_profile_tenant ON aura.m00_configuration_profile(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_configuration_profile_patient ON aura.m00_configuration_profile(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_configuration_profile_visit ON aura.m00_configuration_profile(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_configuration_profile_status ON aura.m00_configuration_profile(status);
CREATE INDEX IF NOT EXISTS idx_m00_configuration_profile_owner ON aura.m00_configuration_profile(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_configuration_profile_updated_at ON aura.m00_configuration_profile;
CREATE TRIGGER trg_m00_configuration_profile_updated_at BEFORE UPDATE ON aura.m00_configuration_profile FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_policy_version (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'PolicyVersion',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_policy_version_tenant ON aura.m00_policy_version(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_policy_version_patient ON aura.m00_policy_version(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_policy_version_visit ON aura.m00_policy_version(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_policy_version_status ON aura.m00_policy_version(status);
CREATE INDEX IF NOT EXISTS idx_m00_policy_version_owner ON aura.m00_policy_version(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_policy_version_updated_at ON aura.m00_policy_version;
CREATE TRIGGER trg_m00_policy_version_updated_at BEFORE UPDATE ON aura.m00_policy_version FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m00_role_bundle (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M00',
  object_type TEXT NOT NULL DEFAULT 'RoleBundle',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m00_role_bundle_tenant ON aura.m00_role_bundle(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m00_role_bundle_patient ON aura.m00_role_bundle(patient_id);
CREATE INDEX IF NOT EXISTS idx_m00_role_bundle_visit ON aura.m00_role_bundle(visit_id);
CREATE INDEX IF NOT EXISTS idx_m00_role_bundle_status ON aura.m00_role_bundle(status);
CREATE INDEX IF NOT EXISTS idx_m00_role_bundle_owner ON aura.m00_role_bundle(owner_user_id);
DROP TRIGGER IF EXISTS trg_m00_role_bundle_updated_at ON aura.m00_role_bundle;
CREATE TRIGGER trg_m00_role_bundle_updated_at BEFORE UPDATE ON aura.m00_role_bundle FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_user (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'User',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_user_tenant ON aura.m01_user(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_user_patient ON aura.m01_user(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_user_visit ON aura.m01_user(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_user_status ON aura.m01_user(status);
CREATE INDEX IF NOT EXISTS idx_m01_user_owner ON aura.m01_user(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_user_updated_at ON aura.m01_user;
CREATE TRIGGER trg_m01_user_updated_at BEFORE UPDATE ON aura.m01_user FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_role (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'Role',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_role_tenant ON aura.m01_role(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_role_patient ON aura.m01_role(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_role_visit ON aura.m01_role(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_role_status ON aura.m01_role(status);
CREATE INDEX IF NOT EXISTS idx_m01_role_owner ON aura.m01_role(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_role_updated_at ON aura.m01_role;
CREATE TRIGGER trg_m01_role_updated_at BEFORE UPDATE ON aura.m01_role FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_permission (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'Permission',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_permission_tenant ON aura.m01_permission(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_permission_patient ON aura.m01_permission(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_permission_visit ON aura.m01_permission(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_permission_status ON aura.m01_permission(status);
CREATE INDEX IF NOT EXISTS idx_m01_permission_owner ON aura.m01_permission(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_permission_updated_at ON aura.m01_permission;
CREATE TRIGGER trg_m01_permission_updated_at BEFORE UPDATE ON aura.m01_permission FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_attribute_policy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'AttributePolicy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_attribute_policy_tenant ON aura.m01_attribute_policy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_attribute_policy_patient ON aura.m01_attribute_policy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_attribute_policy_visit ON aura.m01_attribute_policy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_attribute_policy_status ON aura.m01_attribute_policy(status);
CREATE INDEX IF NOT EXISTS idx_m01_attribute_policy_owner ON aura.m01_attribute_policy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_attribute_policy_updated_at ON aura.m01_attribute_policy;
CREATE TRIGGER trg_m01_attribute_policy_updated_at BEFORE UPDATE ON aura.m01_attribute_policy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_consent_artifact (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'ConsentArtifact',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_consent_artifact_tenant ON aura.m01_consent_artifact(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_consent_artifact_patient ON aura.m01_consent_artifact(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_consent_artifact_visit ON aura.m01_consent_artifact(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_consent_artifact_status ON aura.m01_consent_artifact(status);
CREATE INDEX IF NOT EXISTS idx_m01_consent_artifact_owner ON aura.m01_consent_artifact(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_consent_artifact_updated_at ON aura.m01_consent_artifact;
CREATE TRIGGER trg_m01_consent_artifact_updated_at BEFORE UPDATE ON aura.m01_consent_artifact FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_caregiver_access (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'CaregiverAccess',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_caregiver_access_tenant ON aura.m01_caregiver_access(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_caregiver_access_patient ON aura.m01_caregiver_access(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_caregiver_access_visit ON aura.m01_caregiver_access(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_caregiver_access_status ON aura.m01_caregiver_access(status);
CREATE INDEX IF NOT EXISTS idx_m01_caregiver_access_owner ON aura.m01_caregiver_access(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_caregiver_access_updated_at ON aura.m01_caregiver_access;
CREATE TRIGGER trg_m01_caregiver_access_updated_at BEFORE UPDATE ON aura.m01_caregiver_access FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_break_glass_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'BreakGlassEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_break_glass_event_tenant ON aura.m01_break_glass_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_break_glass_event_patient ON aura.m01_break_glass_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_break_glass_event_visit ON aura.m01_break_glass_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_break_glass_event_status ON aura.m01_break_glass_event(status);
CREATE INDEX IF NOT EXISTS idx_m01_break_glass_event_owner ON aura.m01_break_glass_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_break_glass_event_updated_at ON aura.m01_break_glass_event;
CREATE TRIGGER trg_m01_break_glass_event_updated_at BEFORE UPDATE ON aura.m01_break_glass_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m01_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M01',
  object_type TEXT NOT NULL DEFAULT 'AuditLog',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m01_audit_log_tenant ON aura.m01_audit_log(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m01_audit_log_patient ON aura.m01_audit_log(patient_id);
CREATE INDEX IF NOT EXISTS idx_m01_audit_log_visit ON aura.m01_audit_log(visit_id);
CREATE INDEX IF NOT EXISTS idx_m01_audit_log_status ON aura.m01_audit_log(status);
CREATE INDEX IF NOT EXISTS idx_m01_audit_log_owner ON aura.m01_audit_log(owner_user_id);
DROP TRIGGER IF EXISTS trg_m01_audit_log_updated_at ON aura.m01_audit_log;
CREATE TRIGGER trg_m01_audit_log_updated_at BEFORE UPDATE ON aura.m01_audit_log FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_rtls_tag (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'RtlsTag',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_tag_tenant ON aura.m02_rtls_tag(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_tag_patient ON aura.m02_rtls_tag(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_tag_visit ON aura.m02_rtls_tag(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_tag_status ON aura.m02_rtls_tag(status);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_tag_owner ON aura.m02_rtls_tag(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_rtls_tag_updated_at ON aura.m02_rtls_tag;
CREATE TRIGGER trg_m02_rtls_tag_updated_at BEFORE UPDATE ON aura.m02_rtls_tag FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_rtls_anchor (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'RtlsAnchor',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_anchor_tenant ON aura.m02_rtls_anchor(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_anchor_patient ON aura.m02_rtls_anchor(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_anchor_visit ON aura.m02_rtls_anchor(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_anchor_status ON aura.m02_rtls_anchor(status);
CREATE INDEX IF NOT EXISTS idx_m02_rtls_anchor_owner ON aura.m02_rtls_anchor(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_rtls_anchor_updated_at ON aura.m02_rtls_anchor;
CREATE TRIGGER trg_m02_rtls_anchor_updated_at BEFORE UPDATE ON aura.m02_rtls_anchor FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_location_ping (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'LocationPing',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_location_ping_tenant ON aura.m02_location_ping(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_location_ping_patient ON aura.m02_location_ping(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_location_ping_visit ON aura.m02_location_ping(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_location_ping_status ON aura.m02_location_ping(status);
CREATE INDEX IF NOT EXISTS idx_m02_location_ping_owner ON aura.m02_location_ping(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_location_ping_updated_at ON aura.m02_location_ping;
CREATE TRIGGER trg_m02_location_ping_updated_at BEFORE UPDATE ON aura.m02_location_ping FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_semantic_location (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'SemanticLocation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_semantic_location_tenant ON aura.m02_semantic_location(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_semantic_location_patient ON aura.m02_semantic_location(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_semantic_location_visit ON aura.m02_semantic_location(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_semantic_location_status ON aura.m02_semantic_location(status);
CREATE INDEX IF NOT EXISTS idx_m02_semantic_location_owner ON aura.m02_semantic_location(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_semantic_location_updated_at ON aura.m02_semantic_location;
CREATE TRIGGER trg_m02_semantic_location_updated_at BEFORE UPDATE ON aura.m02_semantic_location FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_room_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'RoomState',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_room_state_tenant ON aura.m02_room_state(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_room_state_patient ON aura.m02_room_state(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_room_state_visit ON aura.m02_room_state(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_room_state_status ON aura.m02_room_state(status);
CREATE INDEX IF NOT EXISTS idx_m02_room_state_owner ON aura.m02_room_state(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_room_state_updated_at ON aura.m02_room_state;
CREATE TRIGGER trg_m02_room_state_updated_at BEFORE UPDATE ON aura.m02_room_state FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_asset_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'AssetState',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_asset_state_tenant ON aura.m02_asset_state(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_asset_state_patient ON aura.m02_asset_state(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_asset_state_visit ON aura.m02_asset_state(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_asset_state_status ON aura.m02_asset_state(status);
CREATE INDEX IF NOT EXISTS idx_m02_asset_state_owner ON aura.m02_asset_state(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_asset_state_updated_at ON aura.m02_asset_state;
CREATE TRIGGER trg_m02_asset_state_updated_at BEFORE UPDATE ON aura.m02_asset_state FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_dwell_interval (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'DwellInterval',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_dwell_interval_tenant ON aura.m02_dwell_interval(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_dwell_interval_patient ON aura.m02_dwell_interval(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_dwell_interval_visit ON aura.m02_dwell_interval(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_dwell_interval_status ON aura.m02_dwell_interval(status);
CREATE INDEX IF NOT EXISTS idx_m02_dwell_interval_owner ON aura.m02_dwell_interval(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_dwell_interval_updated_at ON aura.m02_dwell_interval;
CREATE TRIGGER trg_m02_dwell_interval_updated_at BEFORE UPDATE ON aura.m02_dwell_interval FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m02_flow_signal (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M02',
  object_type TEXT NOT NULL DEFAULT 'FlowSignal',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m02_flow_signal_tenant ON aura.m02_flow_signal(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m02_flow_signal_patient ON aura.m02_flow_signal(patient_id);
CREATE INDEX IF NOT EXISTS idx_m02_flow_signal_visit ON aura.m02_flow_signal(visit_id);
CREATE INDEX IF NOT EXISTS idx_m02_flow_signal_status ON aura.m02_flow_signal(status);
CREATE INDEX IF NOT EXISTS idx_m02_flow_signal_owner ON aura.m02_flow_signal(owner_user_id);
DROP TRIGGER IF EXISTS trg_m02_flow_signal_updated_at ON aura.m02_flow_signal;
CREATE TRIGGER trg_m02_flow_signal_updated_at BEFORE UPDATE ON aura.m02_flow_signal FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_visit_graph (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'VisitGraph',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_visit_graph_tenant ON aura.m03_visit_graph(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_visit_graph_patient ON aura.m03_visit_graph(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_visit_graph_visit ON aura.m03_visit_graph(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_visit_graph_status ON aura.m03_visit_graph(status);
CREATE INDEX IF NOT EXISTS idx_m03_visit_graph_owner ON aura.m03_visit_graph(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_visit_graph_updated_at ON aura.m03_visit_graph;
CREATE TRIGGER trg_m03_visit_graph_updated_at BEFORE UPDATE ON aura.m03_visit_graph FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_readiness_score (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'ReadinessScore',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_score_tenant ON aura.m03_readiness_score(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_score_patient ON aura.m03_readiness_score(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_score_visit ON aura.m03_readiness_score(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_score_status ON aura.m03_readiness_score(status);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_score_owner ON aura.m03_readiness_score(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_readiness_score_updated_at ON aura.m03_readiness_score;
CREATE TRIGGER trg_m03_readiness_score_updated_at BEFORE UPDATE ON aura.m03_readiness_score FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_readiness_domain (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'ReadinessDomain',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_domain_tenant ON aura.m03_readiness_domain(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_domain_patient ON aura.m03_readiness_domain(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_domain_visit ON aura.m03_readiness_domain(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_domain_status ON aura.m03_readiness_domain(status);
CREATE INDEX IF NOT EXISTS idx_m03_readiness_domain_owner ON aura.m03_readiness_domain(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_readiness_domain_updated_at ON aura.m03_readiness_domain;
CREATE TRIGGER trg_m03_readiness_domain_updated_at BEFORE UPDATE ON aura.m03_readiness_domain FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_blocking_issue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'BlockingIssue',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_blocking_issue_tenant ON aura.m03_blocking_issue(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_blocking_issue_patient ON aura.m03_blocking_issue(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_blocking_issue_visit ON aura.m03_blocking_issue(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_blocking_issue_status ON aura.m03_blocking_issue(status);
CREATE INDEX IF NOT EXISTS idx_m03_blocking_issue_owner ON aura.m03_blocking_issue(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_blocking_issue_updated_at ON aura.m03_blocking_issue;
CREATE TRIGGER trg_m03_blocking_issue_updated_at BEFORE UPDATE ON aura.m03_blocking_issue FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_source_link (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'SourceLink',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_source_link_tenant ON aura.m03_source_link(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_source_link_patient ON aura.m03_source_link(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_source_link_visit ON aura.m03_source_link(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_source_link_status ON aura.m03_source_link(status);
CREATE INDEX IF NOT EXISTS idx_m03_source_link_owner ON aura.m03_source_link(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_source_link_updated_at ON aura.m03_source_link;
CREATE TRIGGER trg_m03_source_link_updated_at BEFORE UPDATE ON aura.m03_source_link FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_confidence_score (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'ConfidenceScore',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_confidence_score_tenant ON aura.m03_confidence_score(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_confidence_score_patient ON aura.m03_confidence_score(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_confidence_score_visit ON aura.m03_confidence_score(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_confidence_score_status ON aura.m03_confidence_score(status);
CREATE INDEX IF NOT EXISTS idx_m03_confidence_score_owner ON aura.m03_confidence_score(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_confidence_score_updated_at ON aura.m03_confidence_score;
CREATE TRIGGER trg_m03_confidence_score_updated_at BEFORE UPDATE ON aura.m03_confidence_score FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m03_decision_needed (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M03',
  object_type TEXT NOT NULL DEFAULT 'DecisionNeeded',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m03_decision_needed_tenant ON aura.m03_decision_needed(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m03_decision_needed_patient ON aura.m03_decision_needed(patient_id);
CREATE INDEX IF NOT EXISTS idx_m03_decision_needed_visit ON aura.m03_decision_needed(visit_id);
CREATE INDEX IF NOT EXISTS idx_m03_decision_needed_status ON aura.m03_decision_needed(status);
CREATE INDEX IF NOT EXISTS idx_m03_decision_needed_owner ON aura.m03_decision_needed(owner_user_id);
DROP TRIGGER IF EXISTS trg_m03_decision_needed_updated_at ON aura.m03_decision_needed;
CREATE TRIGGER trg_m03_decision_needed_updated_at BEFORE UPDATE ON aura.m03_decision_needed FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_workflow_definition (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'WorkflowDefinition',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_definition_tenant ON aura.m04_workflow_definition(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_definition_patient ON aura.m04_workflow_definition(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_definition_visit ON aura.m04_workflow_definition(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_definition_status ON aura.m04_workflow_definition(status);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_definition_owner ON aura.m04_workflow_definition(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_workflow_definition_updated_at ON aura.m04_workflow_definition;
CREATE TRIGGER trg_m04_workflow_definition_updated_at BEFORE UPDATE ON aura.m04_workflow_definition FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_workflow_run (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'WorkflowRun',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_run_tenant ON aura.m04_workflow_run(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_run_patient ON aura.m04_workflow_run(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_run_visit ON aura.m04_workflow_run(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_run_status ON aura.m04_workflow_run(status);
CREATE INDEX IF NOT EXISTS idx_m04_workflow_run_owner ON aura.m04_workflow_run(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_workflow_run_updated_at ON aura.m04_workflow_run;
CREATE TRIGGER trg_m04_workflow_run_updated_at BEFORE UPDATE ON aura.m04_workflow_run FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'Task',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_task_tenant ON aura.m04_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_patient ON aura.m04_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_visit ON aura.m04_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_status ON aura.m04_task(status);
CREATE INDEX IF NOT EXISTS idx_m04_task_owner ON aura.m04_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_task_updated_at ON aura.m04_task;
CREATE TRIGGER trg_m04_task_updated_at BEFORE UPDATE ON aura.m04_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'Queue',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_queue_tenant ON aura.m04_queue(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_queue_patient ON aura.m04_queue(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_queue_visit ON aura.m04_queue(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_queue_status ON aura.m04_queue(status);
CREATE INDEX IF NOT EXISTS idx_m04_queue_owner ON aura.m04_queue(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_queue_updated_at ON aura.m04_queue;
CREATE TRIGGER trg_m04_queue_updated_at BEFORE UPDATE ON aura.m04_queue FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_sla_policy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'SlaPolicy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_sla_policy_tenant ON aura.m04_sla_policy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_sla_policy_patient ON aura.m04_sla_policy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_sla_policy_visit ON aura.m04_sla_policy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_sla_policy_status ON aura.m04_sla_policy(status);
CREATE INDEX IF NOT EXISTS idx_m04_sla_policy_owner ON aura.m04_sla_policy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_sla_policy_updated_at ON aura.m04_sla_policy;
CREATE TRIGGER trg_m04_sla_policy_updated_at BEFORE UPDATE ON aura.m04_sla_policy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_escalation_rule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'EscalationRule',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_escalation_rule_tenant ON aura.m04_escalation_rule(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_escalation_rule_patient ON aura.m04_escalation_rule(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_escalation_rule_visit ON aura.m04_escalation_rule(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_escalation_rule_status ON aura.m04_escalation_rule(status);
CREATE INDEX IF NOT EXISTS idx_m04_escalation_rule_owner ON aura.m04_escalation_rule(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_escalation_rule_updated_at ON aura.m04_escalation_rule;
CREATE TRIGGER trg_m04_escalation_rule_updated_at BEFORE UPDATE ON aura.m04_escalation_rule FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_task_assignment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'TaskAssignment',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_task_assignment_tenant ON aura.m04_task_assignment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_assignment_patient ON aura.m04_task_assignment(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_assignment_visit ON aura.m04_task_assignment(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_assignment_status ON aura.m04_task_assignment(status);
CREATE INDEX IF NOT EXISTS idx_m04_task_assignment_owner ON aura.m04_task_assignment(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_task_assignment_updated_at ON aura.m04_task_assignment;
CREATE TRIGGER trg_m04_task_assignment_updated_at BEFORE UPDATE ON aura.m04_task_assignment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m04_task_outcome (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M04',
  object_type TEXT NOT NULL DEFAULT 'TaskOutcome',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m04_task_outcome_tenant ON aura.m04_task_outcome(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_outcome_patient ON aura.m04_task_outcome(patient_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_outcome_visit ON aura.m04_task_outcome(visit_id);
CREATE INDEX IF NOT EXISTS idx_m04_task_outcome_status ON aura.m04_task_outcome(status);
CREATE INDEX IF NOT EXISTS idx_m04_task_outcome_owner ON aura.m04_task_outcome(owner_user_id);
DROP TRIGGER IF EXISTS trg_m04_task_outcome_updated_at ON aura.m04_task_outcome;
CREATE TRIGGER trg_m04_task_outcome_updated_at BEFORE UPDATE ON aura.m04_task_outcome FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_panel_patient (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'PanelPatient',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_panel_patient_tenant ON aura.m05_panel_patient(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_panel_patient_patient ON aura.m05_panel_patient(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_panel_patient_visit ON aura.m05_panel_patient(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_panel_patient_status ON aura.m05_panel_patient(status);
CREATE INDEX IF NOT EXISTS idx_m05_panel_patient_owner ON aura.m05_panel_patient(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_panel_patient_updated_at ON aura.m05_panel_patient;
CREATE TRIGGER trg_m05_panel_patient_updated_at BEFORE UPDATE ON aura.m05_panel_patient FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_risk_tier (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'RiskTier',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_risk_tier_tenant ON aura.m05_risk_tier(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_risk_tier_patient ON aura.m05_risk_tier(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_risk_tier_visit ON aura.m05_risk_tier(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_risk_tier_status ON aura.m05_risk_tier(status);
CREATE INDEX IF NOT EXISTS idx_m05_risk_tier_owner ON aura.m05_risk_tier(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_risk_tier_updated_at ON aura.m05_risk_tier;
CREATE TRIGGER trg_m05_risk_tier_updated_at BEFORE UPDATE ON aura.m05_risk_tier FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_outreach_campaign (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'OutreachCampaign',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_campaign_tenant ON aura.m05_outreach_campaign(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_campaign_patient ON aura.m05_outreach_campaign(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_campaign_visit ON aura.m05_outreach_campaign(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_campaign_status ON aura.m05_outreach_campaign(status);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_campaign_owner ON aura.m05_outreach_campaign(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_outreach_campaign_updated_at ON aura.m05_outreach_campaign;
CREATE TRIGGER trg_m05_outreach_campaign_updated_at BEFORE UPDATE ON aura.m05_outreach_campaign FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_outreach_attempt (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'OutreachAttempt',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_attempt_tenant ON aura.m05_outreach_attempt(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_attempt_patient ON aura.m05_outreach_attempt(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_attempt_visit ON aura.m05_outreach_attempt(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_attempt_status ON aura.m05_outreach_attempt(status);
CREATE INDEX IF NOT EXISTS idx_m05_outreach_attempt_owner ON aura.m05_outreach_attempt(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_outreach_attempt_updated_at ON aura.m05_outreach_attempt;
CREATE TRIGGER trg_m05_outreach_attempt_updated_at BEFORE UPDATE ON aura.m05_outreach_attempt FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_recall_reason (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'RecallReason',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_recall_reason_tenant ON aura.m05_recall_reason(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_recall_reason_patient ON aura.m05_recall_reason(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_recall_reason_visit ON aura.m05_recall_reason(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_recall_reason_status ON aura.m05_recall_reason(status);
CREATE INDEX IF NOT EXISTS idx_m05_recall_reason_owner ON aura.m05_recall_reason(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_recall_reason_updated_at ON aura.m05_recall_reason;
CREATE TRIGGER trg_m05_recall_reason_updated_at BEFORE UPDATE ON aura.m05_recall_reason FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_barrier (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'Barrier',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_barrier_tenant ON aura.m05_barrier(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_barrier_patient ON aura.m05_barrier(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_barrier_visit ON aura.m05_barrier(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_barrier_status ON aura.m05_barrier(status);
CREATE INDEX IF NOT EXISTS idx_m05_barrier_owner ON aura.m05_barrier(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_barrier_updated_at ON aura.m05_barrier;
CREATE TRIGGER trg_m05_barrier_updated_at BEFORE UPDATE ON aura.m05_barrier FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m05_campaign_outcome (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M05',
  object_type TEXT NOT NULL DEFAULT 'CampaignOutcome',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m05_campaign_outcome_tenant ON aura.m05_campaign_outcome(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m05_campaign_outcome_patient ON aura.m05_campaign_outcome(patient_id);
CREATE INDEX IF NOT EXISTS idx_m05_campaign_outcome_visit ON aura.m05_campaign_outcome(visit_id);
CREATE INDEX IF NOT EXISTS idx_m05_campaign_outcome_status ON aura.m05_campaign_outcome(status);
CREATE INDEX IF NOT EXISTS idx_m05_campaign_outcome_owner ON aura.m05_campaign_outcome(owner_user_id);
DROP TRIGGER IF EXISTS trg_m05_campaign_outcome_updated_at ON aura.m05_campaign_outcome;
CREATE TRIGGER trg_m05_campaign_outcome_updated_at BEFORE UPDATE ON aura.m05_campaign_outcome FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_schedule_template (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'ScheduleTemplate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_template_tenant ON aura.m06_schedule_template(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_template_patient ON aura.m06_schedule_template(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_template_visit ON aura.m06_schedule_template(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_template_status ON aura.m06_schedule_template(status);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_template_owner ON aura.m06_schedule_template(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_schedule_template_updated_at ON aura.m06_schedule_template;
CREATE TRIGGER trg_m06_schedule_template_updated_at BEFORE UPDATE ON aura.m06_schedule_template FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_appointment_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'AppointmentRequest',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_appointment_request_tenant ON aura.m06_appointment_request(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_appointment_request_patient ON aura.m06_appointment_request(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_appointment_request_visit ON aura.m06_appointment_request(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_appointment_request_status ON aura.m06_appointment_request(status);
CREATE INDEX IF NOT EXISTS idx_m06_appointment_request_owner ON aura.m06_appointment_request(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_appointment_request_updated_at ON aura.m06_appointment_request;
CREATE TRIGGER trg_m06_appointment_request_updated_at BEFORE UPDATE ON aura.m06_appointment_request FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_visit_type_decision (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'VisitTypeDecision',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_visit_type_decision_tenant ON aura.m06_visit_type_decision(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_visit_type_decision_patient ON aura.m06_visit_type_decision(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_visit_type_decision_visit ON aura.m06_visit_type_decision(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_visit_type_decision_status ON aura.m06_visit_type_decision(status);
CREATE INDEX IF NOT EXISTS idx_m06_visit_type_decision_owner ON aura.m06_visit_type_decision(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_visit_type_decision_updated_at ON aura.m06_visit_type_decision;
CREATE TRIGGER trg_m06_visit_type_decision_updated_at BEFORE UPDATE ON aura.m06_visit_type_decision FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_slot (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'Slot',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_slot_tenant ON aura.m06_slot(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_slot_patient ON aura.m06_slot(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_slot_visit ON aura.m06_slot(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_slot_status ON aura.m06_slot(status);
CREATE INDEX IF NOT EXISTS idx_m06_slot_owner ON aura.m06_slot(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_slot_updated_at ON aura.m06_slot;
CREATE TRIGGER trg_m06_slot_updated_at BEFORE UPDATE ON aura.m06_slot FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_capacity_block (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'CapacityBlock',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_capacity_block_tenant ON aura.m06_capacity_block(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_capacity_block_patient ON aura.m06_capacity_block(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_capacity_block_visit ON aura.m06_capacity_block(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_capacity_block_status ON aura.m06_capacity_block(status);
CREATE INDEX IF NOT EXISTS idx_m06_capacity_block_owner ON aura.m06_capacity_block(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_capacity_block_updated_at ON aura.m06_capacity_block;
CREATE TRIGGER trg_m06_capacity_block_updated_at BEFORE UPDATE ON aura.m06_capacity_block FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_continuity_rule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'ContinuityRule',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_continuity_rule_tenant ON aura.m06_continuity_rule(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_continuity_rule_patient ON aura.m06_continuity_rule(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_continuity_rule_visit ON aura.m06_continuity_rule(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_continuity_rule_status ON aura.m06_continuity_rule(status);
CREATE INDEX IF NOT EXISTS idx_m06_continuity_rule_owner ON aura.m06_continuity_rule(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_continuity_rule_updated_at ON aura.m06_continuity_rule;
CREATE TRIGGER trg_m06_continuity_rule_updated_at BEFORE UPDATE ON aura.m06_continuity_rule FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m06_schedule_risk (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M06',
  object_type TEXT NOT NULL DEFAULT 'ScheduleRisk',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_risk_tenant ON aura.m06_schedule_risk(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_risk_patient ON aura.m06_schedule_risk(patient_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_risk_visit ON aura.m06_schedule_risk(visit_id);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_risk_status ON aura.m06_schedule_risk(status);
CREATE INDEX IF NOT EXISTS idx_m06_schedule_risk_owner ON aura.m06_schedule_risk(owner_user_id);
DROP TRIGGER IF EXISTS trg_m06_schedule_risk_updated_at ON aura.m06_schedule_risk;
CREATE TRIGGER trg_m06_schedule_risk_updated_at BEFORE UPDATE ON aura.m06_schedule_risk FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_pre_visit_plan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'PreVisitPlan',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_plan_tenant ON aura.m07_pre_visit_plan(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_plan_patient ON aura.m07_pre_visit_plan(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_plan_visit ON aura.m07_pre_visit_plan(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_plan_status ON aura.m07_pre_visit_plan(status);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_plan_owner ON aura.m07_pre_visit_plan(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_pre_visit_plan_updated_at ON aura.m07_pre_visit_plan;
CREATE TRIGGER trg_m07_pre_visit_plan_updated_at BEFORE UPDATE ON aura.m07_pre_visit_plan FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_chart_scrub (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'ChartScrub',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_chart_scrub_tenant ON aura.m07_chart_scrub(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_chart_scrub_patient ON aura.m07_chart_scrub(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_chart_scrub_visit ON aura.m07_chart_scrub(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_chart_scrub_status ON aura.m07_chart_scrub(status);
CREATE INDEX IF NOT EXISTS idx_m07_chart_scrub_owner ON aura.m07_chart_scrub(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_chart_scrub_updated_at ON aura.m07_chart_scrub;
CREATE TRIGGER trg_m07_chart_scrub_updated_at BEFORE UPDATE ON aura.m07_chart_scrub FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_huddle_item (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'HuddleItem',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_huddle_item_tenant ON aura.m07_huddle_item(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_huddle_item_patient ON aura.m07_huddle_item(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_huddle_item_visit ON aura.m07_huddle_item(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_huddle_item_status ON aura.m07_huddle_item(status);
CREATE INDEX IF NOT EXISTS idx_m07_huddle_item_owner ON aura.m07_huddle_item(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_huddle_item_updated_at ON aura.m07_huddle_item;
CREATE TRIGGER trg_m07_huddle_item_updated_at BEFORE UPDATE ON aura.m07_huddle_item FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_readiness_lock (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'ReadinessLock',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_readiness_lock_tenant ON aura.m07_readiness_lock(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_readiness_lock_patient ON aura.m07_readiness_lock(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_readiness_lock_visit ON aura.m07_readiness_lock(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_readiness_lock_status ON aura.m07_readiness_lock(status);
CREATE INDEX IF NOT EXISTS idx_m07_readiness_lock_owner ON aura.m07_readiness_lock(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_readiness_lock_updated_at ON aura.m07_readiness_lock;
CREATE TRIGGER trg_m07_readiness_lock_updated_at BEFORE UPDATE ON aura.m07_readiness_lock FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_handoff_packet (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'HandoffPacket',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_handoff_packet_tenant ON aura.m07_handoff_packet(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_handoff_packet_patient ON aura.m07_handoff_packet(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_handoff_packet_visit ON aura.m07_handoff_packet(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_handoff_packet_status ON aura.m07_handoff_packet(status);
CREATE INDEX IF NOT EXISTS idx_m07_handoff_packet_owner ON aura.m07_handoff_packet(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_handoff_packet_updated_at ON aura.m07_handoff_packet;
CREATE TRIGGER trg_m07_handoff_packet_updated_at BEFORE UPDATE ON aura.m07_handoff_packet FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_visit_prep_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'VisitPrepTask',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_visit_prep_task_tenant ON aura.m07_visit_prep_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_visit_prep_task_patient ON aura.m07_visit_prep_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_visit_prep_task_visit ON aura.m07_visit_prep_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_visit_prep_task_status ON aura.m07_visit_prep_task(status);
CREATE INDEX IF NOT EXISTS idx_m07_visit_prep_task_owner ON aura.m07_visit_prep_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_visit_prep_task_updated_at ON aura.m07_visit_prep_task;
CREATE TRIGGER trg_m07_visit_prep_task_updated_at BEFORE UPDATE ON aura.m07_visit_prep_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m07_pre_visit_defect (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M07',
  object_type TEXT NOT NULL DEFAULT 'PreVisitDefect',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_defect_tenant ON aura.m07_pre_visit_defect(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_defect_patient ON aura.m07_pre_visit_defect(patient_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_defect_visit ON aura.m07_pre_visit_defect(visit_id);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_defect_status ON aura.m07_pre_visit_defect(status);
CREATE INDEX IF NOT EXISTS idx_m07_pre_visit_defect_owner ON aura.m07_pre_visit_defect(owner_user_id);
DROP TRIGGER IF EXISTS trg_m07_pre_visit_defect_updated_at ON aura.m07_pre_visit_defect;
CREATE TRIGGER trg_m07_pre_visit_defect_updated_at BEFORE UPDATE ON aura.m07_pre_visit_defect FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_registration_packet (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'RegistrationPacket',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_registration_packet_tenant ON aura.m08_registration_packet(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_registration_packet_patient ON aura.m08_registration_packet(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_registration_packet_visit ON aura.m08_registration_packet(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_registration_packet_status ON aura.m08_registration_packet(status);
CREATE INDEX IF NOT EXISTS idx_m08_registration_packet_owner ON aura.m08_registration_packet(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_registration_packet_updated_at ON aura.m08_registration_packet;
CREATE TRIGGER trg_m08_registration_packet_updated_at BEFORE UPDATE ON aura.m08_registration_packet FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_identity_verification (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'IdentityVerification',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_identity_verification_tenant ON aura.m08_identity_verification(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_identity_verification_patient ON aura.m08_identity_verification(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_identity_verification_visit ON aura.m08_identity_verification(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_identity_verification_status ON aura.m08_identity_verification(status);
CREATE INDEX IF NOT EXISTS idx_m08_identity_verification_owner ON aura.m08_identity_verification(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_identity_verification_updated_at ON aura.m08_identity_verification;
CREATE TRIGGER trg_m08_identity_verification_updated_at BEFORE UPDATE ON aura.m08_identity_verification FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_demographic_update (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'DemographicUpdate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_demographic_update_tenant ON aura.m08_demographic_update(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_demographic_update_patient ON aura.m08_demographic_update(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_demographic_update_visit ON aura.m08_demographic_update(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_demographic_update_status ON aura.m08_demographic_update(status);
CREATE INDEX IF NOT EXISTS idx_m08_demographic_update_owner ON aura.m08_demographic_update(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_demographic_update_updated_at ON aura.m08_demographic_update;
CREATE TRIGGER trg_m08_demographic_update_updated_at BEFORE UPDATE ON aura.m08_demographic_update FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_consent_status (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'ConsentStatus',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_consent_status_tenant ON aura.m08_consent_status(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_consent_status_patient ON aura.m08_consent_status(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_consent_status_visit ON aura.m08_consent_status(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_consent_status_status ON aura.m08_consent_status(status);
CREATE INDEX IF NOT EXISTS idx_m08_consent_status_owner ON aura.m08_consent_status(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_consent_status_updated_at ON aura.m08_consent_status;
CREATE TRIGGER trg_m08_consent_status_updated_at BEFORE UPDATE ON aura.m08_consent_status FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_check_in_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'CheckInEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_check_in_event_tenant ON aura.m08_check_in_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_check_in_event_patient ON aura.m08_check_in_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_check_in_event_visit ON aura.m08_check_in_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_check_in_event_status ON aura.m08_check_in_event(status);
CREATE INDEX IF NOT EXISTS idx_m08_check_in_event_owner ON aura.m08_check_in_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_check_in_event_updated_at ON aura.m08_check_in_event;
CREATE TRIGGER trg_m08_check_in_event_updated_at BEFORE UPDATE ON aura.m08_check_in_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m08_front_desk_exception (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M08',
  object_type TEXT NOT NULL DEFAULT 'FrontDeskException',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m08_front_desk_exception_tenant ON aura.m08_front_desk_exception(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m08_front_desk_exception_patient ON aura.m08_front_desk_exception(patient_id);
CREATE INDEX IF NOT EXISTS idx_m08_front_desk_exception_visit ON aura.m08_front_desk_exception(visit_id);
CREATE INDEX IF NOT EXISTS idx_m08_front_desk_exception_status ON aura.m08_front_desk_exception(status);
CREATE INDEX IF NOT EXISTS idx_m08_front_desk_exception_owner ON aura.m08_front_desk_exception(owner_user_id);
DROP TRIGGER IF EXISTS trg_m08_front_desk_exception_updated_at ON aura.m08_front_desk_exception;
CREATE TRIGGER trg_m08_front_desk_exception_updated_at BEFORE UPDATE ON aura.m08_front_desk_exception FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_external_record_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'ExternalRecordRequest',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_external_record_request_tenant ON aura.m09_external_record_request(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_external_record_request_patient ON aura.m09_external_record_request(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_external_record_request_visit ON aura.m09_external_record_request(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_external_record_request_status ON aura.m09_external_record_request(status);
CREATE INDEX IF NOT EXISTS idx_m09_external_record_request_owner ON aura.m09_external_record_request(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_external_record_request_updated_at ON aura.m09_external_record_request;
CREATE TRIGGER trg_m09_external_record_request_updated_at BEFORE UPDATE ON aura.m09_external_record_request FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_document_reference_index (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'DocumentReferenceIndex',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_document_reference_index_tenant ON aura.m09_document_reference_index(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_document_reference_index_patient ON aura.m09_document_reference_index(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_document_reference_index_visit ON aura.m09_document_reference_index(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_document_reference_index_status ON aura.m09_document_reference_index(status);
CREATE INDEX IF NOT EXISTS idx_m09_document_reference_index_owner ON aura.m09_document_reference_index(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_document_reference_index_updated_at ON aura.m09_document_reference_index;
CREATE TRIGGER trg_m09_document_reference_index_updated_at BEFORE UPDATE ON aura.m09_document_reference_index FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_adt_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'AdtEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_adt_event_tenant ON aura.m09_adt_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_adt_event_patient ON aura.m09_adt_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_adt_event_visit ON aura.m09_adt_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_adt_event_status ON aura.m09_adt_event(status);
CREATE INDEX IF NOT EXISTS idx_m09_adt_event_owner ON aura.m09_adt_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_adt_event_updated_at ON aura.m09_adt_event;
CREATE TRIGGER trg_m09_adt_event_updated_at BEFORE UPDATE ON aura.m09_adt_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_diagnostic_result (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'DiagnosticResult',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_diagnostic_result_tenant ON aura.m09_diagnostic_result(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_diagnostic_result_patient ON aura.m09_diagnostic_result(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_diagnostic_result_visit ON aura.m09_diagnostic_result(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_diagnostic_result_status ON aura.m09_diagnostic_result(status);
CREATE INDEX IF NOT EXISTS idx_m09_diagnostic_result_owner ON aura.m09_diagnostic_result(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_diagnostic_result_updated_at ON aura.m09_diagnostic_result;
CREATE TRIGGER trg_m09_diagnostic_result_updated_at BEFORE UPDATE ON aura.m09_diagnostic_result FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_missing_record_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'MissingRecordTask',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_missing_record_task_tenant ON aura.m09_missing_record_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_missing_record_task_patient ON aura.m09_missing_record_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_missing_record_task_visit ON aura.m09_missing_record_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_missing_record_task_status ON aura.m09_missing_record_task(status);
CREATE INDEX IF NOT EXISTS idx_m09_missing_record_task_owner ON aura.m09_missing_record_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_missing_record_task_updated_at ON aura.m09_missing_record_task;
CREATE TRIGGER trg_m09_missing_record_task_updated_at BEFORE UPDATE ON aura.m09_missing_record_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m09_source_summary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M09',
  object_type TEXT NOT NULL DEFAULT 'SourceSummary',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m09_source_summary_tenant ON aura.m09_source_summary(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m09_source_summary_patient ON aura.m09_source_summary(patient_id);
CREATE INDEX IF NOT EXISTS idx_m09_source_summary_visit ON aura.m09_source_summary(visit_id);
CREATE INDEX IF NOT EXISTS idx_m09_source_summary_status ON aura.m09_source_summary(status);
CREATE INDEX IF NOT EXISTS idx_m09_source_summary_owner ON aura.m09_source_summary(owner_user_id);
DROP TRIGGER IF EXISTS trg_m09_source_summary_updated_at ON aura.m09_source_summary;
CREATE TRIGGER trg_m09_source_summary_updated_at BEFORE UPDATE ON aura.m09_source_summary FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_medication_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'MedicationProfile',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_medication_profile_tenant ON aura.m10_medication_profile(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_profile_patient ON aura.m10_medication_profile(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_profile_visit ON aura.m10_medication_profile(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_profile_status ON aura.m10_medication_profile(status);
CREATE INDEX IF NOT EXISTS idx_m10_medication_profile_owner ON aura.m10_medication_profile(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_medication_profile_updated_at ON aura.m10_medication_profile;
CREATE TRIGGER trg_m10_medication_profile_updated_at BEFORE UPDATE ON aura.m10_medication_profile FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_medication_source (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'MedicationSource',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_medication_source_tenant ON aura.m10_medication_source(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_source_patient ON aura.m10_medication_source(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_source_visit ON aura.m10_medication_source(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_medication_source_status ON aura.m10_medication_source(status);
CREATE INDEX IF NOT EXISTS idx_m10_medication_source_owner ON aura.m10_medication_source(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_medication_source_updated_at ON aura.m10_medication_source;
CREATE TRIGGER trg_m10_medication_source_updated_at BEFORE UPDATE ON aura.m10_medication_source FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_med_discrepancy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'MedDiscrepancy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_med_discrepancy_tenant ON aura.m10_med_discrepancy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_med_discrepancy_patient ON aura.m10_med_discrepancy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_med_discrepancy_visit ON aura.m10_med_discrepancy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_med_discrepancy_status ON aura.m10_med_discrepancy(status);
CREATE INDEX IF NOT EXISTS idx_m10_med_discrepancy_owner ON aura.m10_med_discrepancy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_med_discrepancy_updated_at ON aura.m10_med_discrepancy;
CREATE TRIGGER trg_m10_med_discrepancy_updated_at BEFORE UPDATE ON aura.m10_med_discrepancy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_fill_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'FillHistory',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_fill_history_tenant ON aura.m10_fill_history(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_fill_history_patient ON aura.m10_fill_history(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_fill_history_visit ON aura.m10_fill_history(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_fill_history_status ON aura.m10_fill_history(status);
CREATE INDEX IF NOT EXISTS idx_m10_fill_history_owner ON aura.m10_fill_history(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_fill_history_updated_at ON aura.m10_fill_history;
CREATE TRIGGER trg_m10_fill_history_updated_at BEFORE UPDATE ON aura.m10_fill_history FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_adherence_signal (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'AdherenceSignal',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_adherence_signal_tenant ON aura.m10_adherence_signal(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_adherence_signal_patient ON aura.m10_adherence_signal(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_adherence_signal_visit ON aura.m10_adherence_signal(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_adherence_signal_status ON aura.m10_adherence_signal(status);
CREATE INDEX IF NOT EXISTS idx_m10_adherence_signal_owner ON aura.m10_adherence_signal(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_adherence_signal_updated_at ON aura.m10_adherence_signal;
CREATE TRIGGER trg_m10_adherence_signal_updated_at BEFORE UPDATE ON aura.m10_adherence_signal FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_formulary_check (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'FormularyCheck',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_formulary_check_tenant ON aura.m10_formulary_check(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_formulary_check_patient ON aura.m10_formulary_check(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_formulary_check_visit ON aura.m10_formulary_check(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_formulary_check_status ON aura.m10_formulary_check(status);
CREATE INDEX IF NOT EXISTS idx_m10_formulary_check_owner ON aura.m10_formulary_check(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_formulary_check_updated_at ON aura.m10_formulary_check;
CREATE TRIGGER trg_m10_formulary_check_updated_at BEFORE UPDATE ON aura.m10_formulary_check FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m10_pharmacy_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M10',
  object_type TEXT NOT NULL DEFAULT 'PharmacyTask',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m10_pharmacy_task_tenant ON aura.m10_pharmacy_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m10_pharmacy_task_patient ON aura.m10_pharmacy_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m10_pharmacy_task_visit ON aura.m10_pharmacy_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m10_pharmacy_task_status ON aura.m10_pharmacy_task(status);
CREATE INDEX IF NOT EXISTS idx_m10_pharmacy_task_owner ON aura.m10_pharmacy_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m10_pharmacy_task_updated_at ON aura.m10_pharmacy_task;
CREATE TRIGGER trg_m10_pharmacy_task_updated_at BEFORE UPDATE ON aura.m10_pharmacy_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_eligibility_check (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'EligibilityCheck',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_eligibility_check_tenant ON aura.m11_eligibility_check(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_eligibility_check_patient ON aura.m11_eligibility_check(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_eligibility_check_visit ON aura.m11_eligibility_check(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_eligibility_check_status ON aura.m11_eligibility_check(status);
CREATE INDEX IF NOT EXISTS idx_m11_eligibility_check_owner ON aura.m11_eligibility_check(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_eligibility_check_updated_at ON aura.m11_eligibility_check;
CREATE TRIGGER trg_m11_eligibility_check_updated_at BEFORE UPDATE ON aura.m11_eligibility_check FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_benefit_snapshot (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'BenefitSnapshot',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_benefit_snapshot_tenant ON aura.m11_benefit_snapshot(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_benefit_snapshot_patient ON aura.m11_benefit_snapshot(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_benefit_snapshot_visit ON aura.m11_benefit_snapshot(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_benefit_snapshot_status ON aura.m11_benefit_snapshot(status);
CREATE INDEX IF NOT EXISTS idx_m11_benefit_snapshot_owner ON aura.m11_benefit_snapshot(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_benefit_snapshot_updated_at ON aura.m11_benefit_snapshot;
CREATE TRIGGER trg_m11_benefit_snapshot_updated_at BEFORE UPDATE ON aura.m11_benefit_snapshot FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_estimate (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'Estimate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_estimate_tenant ON aura.m11_estimate(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_estimate_patient ON aura.m11_estimate(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_estimate_visit ON aura.m11_estimate(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_estimate_status ON aura.m11_estimate(status);
CREATE INDEX IF NOT EXISTS idx_m11_estimate_owner ON aura.m11_estimate(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_estimate_updated_at ON aura.m11_estimate;
CREATE TRIGGER trg_m11_estimate_updated_at BEFORE UPDATE ON aura.m11_estimate FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_good_faith_estimate (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'GoodFaithEstimate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_good_faith_estimate_tenant ON aura.m11_good_faith_estimate(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_good_faith_estimate_patient ON aura.m11_good_faith_estimate(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_good_faith_estimate_visit ON aura.m11_good_faith_estimate(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_good_faith_estimate_status ON aura.m11_good_faith_estimate(status);
CREATE INDEX IF NOT EXISTS idx_m11_good_faith_estimate_owner ON aura.m11_good_faith_estimate(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_good_faith_estimate_updated_at ON aura.m11_good_faith_estimate;
CREATE TRIGGER trg_m11_good_faith_estimate_updated_at BEFORE UPDATE ON aura.m11_good_faith_estimate FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_payment_intent (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'PaymentIntent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_payment_intent_tenant ON aura.m11_payment_intent(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_payment_intent_patient ON aura.m11_payment_intent(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_payment_intent_visit ON aura.m11_payment_intent(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_payment_intent_status ON aura.m11_payment_intent(status);
CREATE INDEX IF NOT EXISTS idx_m11_payment_intent_owner ON aura.m11_payment_intent(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_payment_intent_updated_at ON aura.m11_payment_intent;
CREATE TRIGGER trg_m11_payment_intent_updated_at BEFORE UPDATE ON aura.m11_payment_intent FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_financial_assistance_screen (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'FinancialAssistanceScreen',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_financial_assistance_screen_tenant ON aura.m11_financial_assistance_screen(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_financial_assistance_screen_patient ON aura.m11_financial_assistance_screen(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_financial_assistance_screen_visit ON aura.m11_financial_assistance_screen(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_financial_assistance_screen_status ON aura.m11_financial_assistance_screen(status);
CREATE INDEX IF NOT EXISTS idx_m11_financial_assistance_screen_owner ON aura.m11_financial_assistance_screen(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_financial_assistance_screen_updated_at ON aura.m11_financial_assistance_screen;
CREATE TRIGGER trg_m11_financial_assistance_screen_updated_at BEFORE UPDATE ON aura.m11_financial_assistance_screen FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m11_rcm_exception (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M11',
  object_type TEXT NOT NULL DEFAULT 'RcmException',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m11_rcm_exception_tenant ON aura.m11_rcm_exception(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m11_rcm_exception_patient ON aura.m11_rcm_exception(patient_id);
CREATE INDEX IF NOT EXISTS idx_m11_rcm_exception_visit ON aura.m11_rcm_exception(visit_id);
CREATE INDEX IF NOT EXISTS idx_m11_rcm_exception_status ON aura.m11_rcm_exception(status);
CREATE INDEX IF NOT EXISTS idx_m11_rcm_exception_owner ON aura.m11_rcm_exception(owner_user_id);
DROP TRIGGER IF EXISTS trg_m11_rcm_exception_updated_at ON aura.m11_rcm_exception;
CREATE TRIGGER trg_m11_rcm_exception_updated_at BEFORE UPDATE ON aura.m11_rcm_exception FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_payer_rule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'PayerRule',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_payer_rule_tenant ON aura.m12_payer_rule(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_rule_patient ON aura.m12_payer_rule(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_rule_visit ON aura.m12_payer_rule(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_rule_status ON aura.m12_payer_rule(status);
CREATE INDEX IF NOT EXISTS idx_m12_payer_rule_owner ON aura.m12_payer_rule(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_payer_rule_updated_at ON aura.m12_payer_rule;
CREATE TRIGGER trg_m12_payer_rule_updated_at BEFORE UPDATE ON aura.m12_payer_rule FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_authorization_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'AuthorizationRequest',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_authorization_request_tenant ON aura.m12_authorization_request(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_authorization_request_patient ON aura.m12_authorization_request(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_authorization_request_visit ON aura.m12_authorization_request(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_authorization_request_status ON aura.m12_authorization_request(status);
CREATE INDEX IF NOT EXISTS idx_m12_authorization_request_owner ON aura.m12_authorization_request(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_authorization_request_updated_at ON aura.m12_authorization_request;
CREATE TRIGGER trg_m12_authorization_request_updated_at BEFORE UPDATE ON aura.m12_authorization_request FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_referral_request (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'ReferralRequest',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_referral_request_tenant ON aura.m12_referral_request(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_referral_request_patient ON aura.m12_referral_request(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_referral_request_visit ON aura.m12_referral_request(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_referral_request_status ON aura.m12_referral_request(status);
CREATE INDEX IF NOT EXISTS idx_m12_referral_request_owner ON aura.m12_referral_request(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_referral_request_updated_at ON aura.m12_referral_request;
CREATE TRIGGER trg_m12_referral_request_updated_at BEFORE UPDATE ON aura.m12_referral_request FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_medical_necessity_check (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'MedicalNecessityCheck',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_medical_necessity_check_tenant ON aura.m12_medical_necessity_check(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_medical_necessity_check_patient ON aura.m12_medical_necessity_check(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_medical_necessity_check_visit ON aura.m12_medical_necessity_check(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_medical_necessity_check_status ON aura.m12_medical_necessity_check(status);
CREATE INDEX IF NOT EXISTS idx_m12_medical_necessity_check_owner ON aura.m12_medical_necessity_check(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_medical_necessity_check_updated_at ON aura.m12_medical_necessity_check;
CREATE TRIGGER trg_m12_medical_necessity_check_updated_at BEFORE UPDATE ON aura.m12_medical_necessity_check FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_payer_decision (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'PayerDecision',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_payer_decision_tenant ON aura.m12_payer_decision(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_decision_patient ON aura.m12_payer_decision(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_decision_visit ON aura.m12_payer_decision(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_payer_decision_status ON aura.m12_payer_decision(status);
CREATE INDEX IF NOT EXISTS idx_m12_payer_decision_owner ON aura.m12_payer_decision(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_payer_decision_updated_at ON aura.m12_payer_decision;
CREATE TRIGGER trg_m12_payer_decision_updated_at BEFORE UPDATE ON aura.m12_payer_decision FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_appeal (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'Appeal',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_appeal_tenant ON aura.m12_appeal(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_appeal_patient ON aura.m12_appeal(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_appeal_visit ON aura.m12_appeal(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_appeal_status ON aura.m12_appeal(status);
CREATE INDEX IF NOT EXISTS idx_m12_appeal_owner ON aura.m12_appeal(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_appeal_updated_at ON aura.m12_appeal;
CREATE TRIGGER trg_m12_appeal_updated_at BEFORE UPDATE ON aura.m12_appeal FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m12_denial_root_cause (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M12',
  object_type TEXT NOT NULL DEFAULT 'DenialRootCause',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m12_denial_root_cause_tenant ON aura.m12_denial_root_cause(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m12_denial_root_cause_patient ON aura.m12_denial_root_cause(patient_id);
CREATE INDEX IF NOT EXISTS idx_m12_denial_root_cause_visit ON aura.m12_denial_root_cause(visit_id);
CREATE INDEX IF NOT EXISTS idx_m12_denial_root_cause_status ON aura.m12_denial_root_cause(status);
CREATE INDEX IF NOT EXISTS idx_m12_denial_root_cause_owner ON aura.m12_denial_root_cause(owner_user_id);
DROP TRIGGER IF EXISTS trg_m12_denial_root_cause_updated_at ON aura.m12_denial_root_cause;
CREATE TRIGGER trg_m12_denial_root_cause_updated_at BEFORE UPDATE ON aura.m12_denial_root_cause FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_measure (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'Measure',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_measure_tenant ON aura.m13_measure(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_patient ON aura.m13_measure(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_visit ON aura.m13_measure(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_status ON aura.m13_measure(status);
CREATE INDEX IF NOT EXISTS idx_m13_measure_owner ON aura.m13_measure(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_measure_updated_at ON aura.m13_measure;
CREATE TRIGGER trg_m13_measure_updated_at BEFORE UPDATE ON aura.m13_measure FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_measure_version (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'MeasureVersion',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_measure_version_tenant ON aura.m13_measure_version(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_version_patient ON aura.m13_measure_version(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_version_visit ON aura.m13_measure_version(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_measure_version_status ON aura.m13_measure_version(status);
CREATE INDEX IF NOT EXISTS idx_m13_measure_version_owner ON aura.m13_measure_version(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_measure_version_updated_at ON aura.m13_measure_version;
CREATE TRIGGER trg_m13_measure_version_updated_at BEFORE UPDATE ON aura.m13_measure_version FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_care_gap (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'CareGap',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_care_gap_tenant ON aura.m13_care_gap(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_care_gap_patient ON aura.m13_care_gap(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_care_gap_visit ON aura.m13_care_gap(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_care_gap_status ON aura.m13_care_gap(status);
CREATE INDEX IF NOT EXISTS idx_m13_care_gap_owner ON aura.m13_care_gap(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_care_gap_updated_at ON aura.m13_care_gap;
CREATE TRIGGER trg_m13_care_gap_updated_at BEFORE UPDATE ON aura.m13_care_gap FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_gap_classification (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'GapClassification',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_gap_classification_tenant ON aura.m13_gap_classification(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_gap_classification_patient ON aura.m13_gap_classification(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_gap_classification_visit ON aura.m13_gap_classification(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_gap_classification_status ON aura.m13_gap_classification(status);
CREATE INDEX IF NOT EXISTS idx_m13_gap_classification_owner ON aura.m13_gap_classification(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_gap_classification_updated_at ON aura.m13_gap_classification;
CREATE TRIGGER trg_m13_gap_classification_updated_at BEFORE UPDATE ON aura.m13_gap_classification FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_quality_action (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'QualityAction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_quality_action_tenant ON aura.m13_quality_action(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_quality_action_patient ON aura.m13_quality_action(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_quality_action_visit ON aura.m13_quality_action(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_quality_action_status ON aura.m13_quality_action(status);
CREATE INDEX IF NOT EXISTS idx_m13_quality_action_owner ON aura.m13_quality_action(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_quality_action_updated_at ON aura.m13_quality_action;
CREATE TRIGGER trg_m13_quality_action_updated_at BEFORE UPDATE ON aura.m13_quality_action FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_exclusion_evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'ExclusionEvidence',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_exclusion_evidence_tenant ON aura.m13_exclusion_evidence(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_exclusion_evidence_patient ON aura.m13_exclusion_evidence(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_exclusion_evidence_visit ON aura.m13_exclusion_evidence(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_exclusion_evidence_status ON aura.m13_exclusion_evidence(status);
CREATE INDEX IF NOT EXISTS idx_m13_exclusion_evidence_owner ON aura.m13_exclusion_evidence(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_exclusion_evidence_updated_at ON aura.m13_exclusion_evidence;
CREATE TRIGGER trg_m13_exclusion_evidence_updated_at BEFORE UPDATE ON aura.m13_exclusion_evidence FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m13_outcome_metric (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M13',
  object_type TEXT NOT NULL DEFAULT 'OutcomeMetric',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m13_outcome_metric_tenant ON aura.m13_outcome_metric(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m13_outcome_metric_patient ON aura.m13_outcome_metric(patient_id);
CREATE INDEX IF NOT EXISTS idx_m13_outcome_metric_visit ON aura.m13_outcome_metric(visit_id);
CREATE INDEX IF NOT EXISTS idx_m13_outcome_metric_status ON aura.m13_outcome_metric(status);
CREATE INDEX IF NOT EXISTS idx_m13_outcome_metric_owner ON aura.m13_outcome_metric(owner_user_id);
DROP TRIGGER IF EXISTS trg_m13_outcome_metric_updated_at ON aura.m13_outcome_metric;
CREATE TRIGGER trg_m13_outcome_metric_updated_at BEFORE UPDATE ON aura.m13_outcome_metric FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_infection_screen (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'InfectionScreen',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_infection_screen_tenant ON aura.m14_infection_screen(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_infection_screen_patient ON aura.m14_infection_screen(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_infection_screen_visit ON aura.m14_infection_screen(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_infection_screen_status ON aura.m14_infection_screen(status);
CREATE INDEX IF NOT EXISTS idx_m14_infection_screen_owner ON aura.m14_infection_screen(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_infection_screen_updated_at ON aura.m14_infection_screen;
CREATE TRIGGER trg_m14_infection_screen_updated_at BEFORE UPDATE ON aura.m14_infection_screen FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_precaution_level (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'PrecautionLevel',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_precaution_level_tenant ON aura.m14_precaution_level(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_precaution_level_patient ON aura.m14_precaution_level(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_precaution_level_visit ON aura.m14_precaution_level(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_precaution_level_status ON aura.m14_precaution_level(status);
CREATE INDEX IF NOT EXISTS idx_m14_precaution_level_owner ON aura.m14_precaution_level(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_precaution_level_updated_at ON aura.m14_precaution_level;
CREATE TRIGGER trg_m14_precaution_level_updated_at BEFORE UPDATE ON aura.m14_precaution_level FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_room_clean_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'RoomCleanState',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_room_clean_state_tenant ON aura.m14_room_clean_state(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_room_clean_state_patient ON aura.m14_room_clean_state(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_room_clean_state_visit ON aura.m14_room_clean_state(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_room_clean_state_status ON aura.m14_room_clean_state(status);
CREATE INDEX IF NOT EXISTS idx_m14_room_clean_state_owner ON aura.m14_room_clean_state(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_room_clean_state_updated_at ON aura.m14_room_clean_state;
CREATE TRIGGER trg_m14_room_clean_state_updated_at BEFORE UPDATE ON aura.m14_room_clean_state FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_cleaning_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'CleaningTask',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_cleaning_task_tenant ON aura.m14_cleaning_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_cleaning_task_patient ON aura.m14_cleaning_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_cleaning_task_visit ON aura.m14_cleaning_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_cleaning_task_status ON aura.m14_cleaning_task(status);
CREATE INDEX IF NOT EXISTS idx_m14_cleaning_task_owner ON aura.m14_cleaning_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_cleaning_task_updated_at ON aura.m14_cleaning_task;
CREATE TRIGGER trg_m14_cleaning_task_updated_at BEFORE UPDATE ON aura.m14_cleaning_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_ppe_requirement (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'PpeRequirement',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_ppe_requirement_tenant ON aura.m14_ppe_requirement(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_ppe_requirement_patient ON aura.m14_ppe_requirement(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_ppe_requirement_visit ON aura.m14_ppe_requirement(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_ppe_requirement_status ON aura.m14_ppe_requirement(status);
CREATE INDEX IF NOT EXISTS idx_m14_ppe_requirement_owner ON aura.m14_ppe_requirement(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_ppe_requirement_updated_at ON aura.m14_ppe_requirement;
CREATE TRIGGER trg_m14_ppe_requirement_updated_at BEFORE UPDATE ON aura.m14_ppe_requirement FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_equipment_clean_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'EquipmentCleanState',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_equipment_clean_state_tenant ON aura.m14_equipment_clean_state(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_equipment_clean_state_patient ON aura.m14_equipment_clean_state(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_equipment_clean_state_visit ON aura.m14_equipment_clean_state(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_equipment_clean_state_status ON aura.m14_equipment_clean_state(status);
CREATE INDEX IF NOT EXISTS idx_m14_equipment_clean_state_owner ON aura.m14_equipment_clean_state(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_equipment_clean_state_updated_at ON aura.m14_equipment_clean_state;
CREATE TRIGGER trg_m14_equipment_clean_state_updated_at BEFORE UPDATE ON aura.m14_equipment_clean_state FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m14_exposure_window (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M14',
  object_type TEXT NOT NULL DEFAULT 'ExposureWindow',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m14_exposure_window_tenant ON aura.m14_exposure_window(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m14_exposure_window_patient ON aura.m14_exposure_window(patient_id);
CREATE INDEX IF NOT EXISTS idx_m14_exposure_window_visit ON aura.m14_exposure_window(visit_id);
CREATE INDEX IF NOT EXISTS idx_m14_exposure_window_status ON aura.m14_exposure_window(status);
CREATE INDEX IF NOT EXISTS idx_m14_exposure_window_owner ON aura.m14_exposure_window(owner_user_id);
DROP TRIGGER IF EXISTS trg_m14_exposure_window_updated_at ON aura.m14_exposure_window;
CREATE TRIGGER trg_m14_exposure_window_updated_at BEFORE UPDATE ON aura.m14_exposure_window FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_care_program_candidate (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'CareProgramCandidate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_candidate_tenant ON aura.m15_care_program_candidate(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_candidate_patient ON aura.m15_care_program_candidate(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_candidate_visit ON aura.m15_care_program_candidate(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_candidate_status ON aura.m15_care_program_candidate(status);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_candidate_owner ON aura.m15_care_program_candidate(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_care_program_candidate_updated_at ON aura.m15_care_program_candidate;
CREATE TRIGGER trg_m15_care_program_candidate_updated_at BEFORE UPDATE ON aura.m15_care_program_candidate FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_care_program_enrollment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'CareProgramEnrollment',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_enrollment_tenant ON aura.m15_care_program_enrollment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_enrollment_patient ON aura.m15_care_program_enrollment(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_enrollment_visit ON aura.m15_care_program_enrollment(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_enrollment_status ON aura.m15_care_program_enrollment(status);
CREATE INDEX IF NOT EXISTS idx_m15_care_program_enrollment_owner ON aura.m15_care_program_enrollment(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_care_program_enrollment_updated_at ON aura.m15_care_program_enrollment;
CREATE TRIGGER trg_m15_care_program_enrollment_updated_at BEFORE UPDATE ON aura.m15_care_program_enrollment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_consent_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'ConsentRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_consent_record_tenant ON aura.m15_consent_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_consent_record_patient ON aura.m15_consent_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_consent_record_visit ON aura.m15_consent_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_consent_record_status ON aura.m15_consent_record(status);
CREATE INDEX IF NOT EXISTS idx_m15_consent_record_owner ON aura.m15_consent_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_consent_record_updated_at ON aura.m15_consent_record;
CREATE TRIGGER trg_m15_consent_record_updated_at BEFORE UPDATE ON aura.m15_consent_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_care_plan (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'CarePlan',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_care_plan_tenant ON aura.m15_care_plan(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_plan_patient ON aura.m15_care_plan(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_plan_visit ON aura.m15_care_plan(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_plan_status ON aura.m15_care_plan(status);
CREATE INDEX IF NOT EXISTS idx_m15_care_plan_owner ON aura.m15_care_plan(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_care_plan_updated_at ON aura.m15_care_plan;
CREATE TRIGGER trg_m15_care_plan_updated_at BEFORE UPDATE ON aura.m15_care_plan FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_care_management_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'CareManagementActivity',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_care_management_activity_tenant ON aura.m15_care_management_activity(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_management_activity_patient ON aura.m15_care_management_activity(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_management_activity_visit ON aura.m15_care_management_activity(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_care_management_activity_status ON aura.m15_care_management_activity(status);
CREATE INDEX IF NOT EXISTS idx_m15_care_management_activity_owner ON aura.m15_care_management_activity(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_care_management_activity_updated_at ON aura.m15_care_management_activity;
CREATE TRIGGER trg_m15_care_management_activity_updated_at BEFORE UPDATE ON aura.m15_care_management_activity FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_monthly_service_period (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'MonthlyServicePeriod',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_monthly_service_period_tenant ON aura.m15_monthly_service_period(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_monthly_service_period_patient ON aura.m15_monthly_service_period(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_monthly_service_period_visit ON aura.m15_monthly_service_period(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_monthly_service_period_status ON aura.m15_monthly_service_period(status);
CREATE INDEX IF NOT EXISTS idx_m15_monthly_service_period_owner ON aura.m15_monthly_service_period(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_monthly_service_period_updated_at ON aura.m15_monthly_service_period;
CREATE TRIGGER trg_m15_monthly_service_period_updated_at BEFORE UPDATE ON aura.m15_monthly_service_period FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m15_duplicate_billing_risk (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M15',
  object_type TEXT NOT NULL DEFAULT 'DuplicateBillingRisk',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m15_duplicate_billing_risk_tenant ON aura.m15_duplicate_billing_risk(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m15_duplicate_billing_risk_patient ON aura.m15_duplicate_billing_risk(patient_id);
CREATE INDEX IF NOT EXISTS idx_m15_duplicate_billing_risk_visit ON aura.m15_duplicate_billing_risk(visit_id);
CREATE INDEX IF NOT EXISTS idx_m15_duplicate_billing_risk_status ON aura.m15_duplicate_billing_risk(status);
CREATE INDEX IF NOT EXISTS idx_m15_duplicate_billing_risk_owner ON aura.m15_duplicate_billing_risk(owner_user_id);
DROP TRIGGER IF EXISTS trg_m15_duplicate_billing_risk_updated_at ON aura.m15_duplicate_billing_risk;
CREATE TRIGGER trg_m15_duplicate_billing_risk_updated_at BEFORE UPDATE ON aura.m15_duplicate_billing_risk FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_rooming_session (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'RoomingSession',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_rooming_session_tenant ON aura.m16_rooming_session(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_rooming_session_patient ON aura.m16_rooming_session(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_rooming_session_visit ON aura.m16_rooming_session(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_rooming_session_status ON aura.m16_rooming_session(status);
CREATE INDEX IF NOT EXISTS idx_m16_rooming_session_owner ON aura.m16_rooming_session(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_rooming_session_updated_at ON aura.m16_rooming_session;
CREATE TRIGGER trg_m16_rooming_session_updated_at BEFORE UPDATE ON aura.m16_rooming_session FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_vital_set (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'VitalSet',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_vital_set_tenant ON aura.m16_vital_set(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_vital_set_patient ON aura.m16_vital_set(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_vital_set_visit ON aura.m16_vital_set(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_vital_set_status ON aura.m16_vital_set(status);
CREATE INDEX IF NOT EXISTS idx_m16_vital_set_owner ON aura.m16_vital_set(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_vital_set_updated_at ON aura.m16_vital_set;
CREATE TRIGGER trg_m16_vital_set_updated_at BEFORE UPDATE ON aura.m16_vital_set FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_screening_result (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'ScreeningResult',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_screening_result_tenant ON aura.m16_screening_result(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_screening_result_patient ON aura.m16_screening_result(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_screening_result_visit ON aura.m16_screening_result(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_screening_result_status ON aura.m16_screening_result(status);
CREATE INDEX IF NOT EXISTS idx_m16_screening_result_owner ON aura.m16_screening_result(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_screening_result_updated_at ON aura.m16_screening_result;
CREATE TRIGGER trg_m16_screening_result_updated_at BEFORE UPDATE ON aura.m16_screening_result FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_standing_order_action (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'StandingOrderAction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_standing_order_action_tenant ON aura.m16_standing_order_action(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_standing_order_action_patient ON aura.m16_standing_order_action(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_standing_order_action_visit ON aura.m16_standing_order_action(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_standing_order_action_status ON aura.m16_standing_order_action(status);
CREATE INDEX IF NOT EXISTS idx_m16_standing_order_action_owner ON aura.m16_standing_order_action(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_standing_order_action_updated_at ON aura.m16_standing_order_action;
CREATE TRIGGER trg_m16_standing_order_action_updated_at BEFORE UPDATE ON aura.m16_standing_order_action FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_telehealth_pre_rooming (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'TelehealthPreRooming',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_telehealth_pre_rooming_tenant ON aura.m16_telehealth_pre_rooming(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_telehealth_pre_rooming_patient ON aura.m16_telehealth_pre_rooming(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_telehealth_pre_rooming_visit ON aura.m16_telehealth_pre_rooming(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_telehealth_pre_rooming_status ON aura.m16_telehealth_pre_rooming(status);
CREATE INDEX IF NOT EXISTS idx_m16_telehealth_pre_rooming_owner ON aura.m16_telehealth_pre_rooming(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_telehealth_pre_rooming_updated_at ON aura.m16_telehealth_pre_rooming;
CREATE TRIGGER trg_m16_telehealth_pre_rooming_updated_at BEFORE UPDATE ON aura.m16_telehealth_pre_rooming FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m16_np_handoff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M16',
  object_type TEXT NOT NULL DEFAULT 'NpHandoff',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m16_np_handoff_tenant ON aura.m16_np_handoff(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m16_np_handoff_patient ON aura.m16_np_handoff(patient_id);
CREATE INDEX IF NOT EXISTS idx_m16_np_handoff_visit ON aura.m16_np_handoff(visit_id);
CREATE INDEX IF NOT EXISTS idx_m16_np_handoff_status ON aura.m16_np_handoff(status);
CREATE INDEX IF NOT EXISTS idx_m16_np_handoff_owner ON aura.m16_np_handoff(owner_user_id);
DROP TRIGGER IF EXISTS trg_m16_np_handoff_updated_at ON aura.m16_np_handoff;
CREATE TRIGGER trg_m16_np_handoff_updated_at BEFORE UPDATE ON aura.m16_np_handoff FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_np_decision_view (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'NpDecisionView',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_np_decision_view_tenant ON aura.m17_np_decision_view(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_np_decision_view_patient ON aura.m17_np_decision_view(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_np_decision_view_visit ON aura.m17_np_decision_view(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_np_decision_view_status ON aura.m17_np_decision_view(status);
CREATE INDEX IF NOT EXISTS idx_m17_np_decision_view_owner ON aura.m17_np_decision_view(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_np_decision_view_updated_at ON aura.m17_np_decision_view;
CREATE TRIGGER trg_m17_np_decision_view_updated_at BEFORE UPDATE ON aura.m17_np_decision_view FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_encounter_support_prompt (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'EncounterSupportPrompt',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_encounter_support_prompt_tenant ON aura.m17_encounter_support_prompt(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_encounter_support_prompt_patient ON aura.m17_encounter_support_prompt(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_encounter_support_prompt_visit ON aura.m17_encounter_support_prompt(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_encounter_support_prompt_status ON aura.m17_encounter_support_prompt(status);
CREATE INDEX IF NOT EXISTS idx_m17_encounter_support_prompt_owner ON aura.m17_encounter_support_prompt(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_encounter_support_prompt_updated_at ON aura.m17_encounter_support_prompt;
CREATE TRIGGER trg_m17_encounter_support_prompt_updated_at BEFORE UPDATE ON aura.m17_encounter_support_prompt FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_supervision_policy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'SupervisionPolicy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_supervision_policy_tenant ON aura.m17_supervision_policy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_supervision_policy_patient ON aura.m17_supervision_policy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_supervision_policy_visit ON aura.m17_supervision_policy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_supervision_policy_status ON aura.m17_supervision_policy(status);
CREATE INDEX IF NOT EXISTS idx_m17_supervision_policy_owner ON aura.m17_supervision_policy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_supervision_policy_updated_at ON aura.m17_supervision_policy;
CREATE TRIGGER trg_m17_supervision_policy_updated_at BEFORE UPDATE ON aura.m17_supervision_policy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_chart_review_case (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'ChartReviewCase',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_chart_review_case_tenant ON aura.m17_chart_review_case(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_chart_review_case_patient ON aura.m17_chart_review_case(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_chart_review_case_visit ON aura.m17_chart_review_case(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_chart_review_case_status ON aura.m17_chart_review_case(status);
CREATE INDEX IF NOT EXISTS idx_m17_chart_review_case_owner ON aura.m17_chart_review_case(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_chart_review_case_updated_at ON aura.m17_chart_review_case;
CREATE TRIGGER trg_m17_chart_review_case_updated_at BEFORE UPDATE ON aura.m17_chart_review_case FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_medical_director_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'MedicalDirectorReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_medical_director_review_tenant ON aura.m17_medical_director_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_medical_director_review_patient ON aura.m17_medical_director_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_medical_director_review_visit ON aura.m17_medical_director_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_medical_director_review_status ON aura.m17_medical_director_review(status);
CREATE INDEX IF NOT EXISTS idx_m17_medical_director_review_owner ON aura.m17_medical_director_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_medical_director_review_updated_at ON aura.m17_medical_director_review;
CREATE TRIGGER trg_m17_medical_director_review_updated_at BEFORE UPDATE ON aura.m17_medical_director_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m17_decision_trace (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M17',
  object_type TEXT NOT NULL DEFAULT 'DecisionTrace',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m17_decision_trace_tenant ON aura.m17_decision_trace(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m17_decision_trace_patient ON aura.m17_decision_trace(patient_id);
CREATE INDEX IF NOT EXISTS idx_m17_decision_trace_visit ON aura.m17_decision_trace(visit_id);
CREATE INDEX IF NOT EXISTS idx_m17_decision_trace_status ON aura.m17_decision_trace(status);
CREATE INDEX IF NOT EXISTS idx_m17_decision_trace_owner ON aura.m17_decision_trace(owner_user_id);
DROP TRIGGER IF EXISTS trg_m17_decision_trace_updated_at ON aura.m17_decision_trace;
CREATE TRIGGER trg_m17_decision_trace_updated_at BEFORE UPDATE ON aura.m17_decision_trace FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_engagement_preference (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'EngagementPreference',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_engagement_preference_tenant ON aura.m18_engagement_preference(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_engagement_preference_patient ON aura.m18_engagement_preference(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_engagement_preference_visit ON aura.m18_engagement_preference(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_engagement_preference_status ON aura.m18_engagement_preference(status);
CREATE INDEX IF NOT EXISTS idx_m18_engagement_preference_owner ON aura.m18_engagement_preference(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_engagement_preference_updated_at ON aura.m18_engagement_preference;
CREATE TRIGGER trg_m18_engagement_preference_updated_at BEFORE UPDATE ON aura.m18_engagement_preference FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_message_thread (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'MessageThread',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_message_thread_tenant ON aura.m18_message_thread(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_message_thread_patient ON aura.m18_message_thread(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_message_thread_visit ON aura.m18_message_thread(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_message_thread_status ON aura.m18_message_thread(status);
CREATE INDEX IF NOT EXISTS idx_m18_message_thread_owner ON aura.m18_message_thread(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_message_thread_updated_at ON aura.m18_message_thread;
CREATE TRIGGER trg_m18_message_thread_updated_at BEFORE UPDATE ON aura.m18_message_thread FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_form_session (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'FormSession',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_form_session_tenant ON aura.m18_form_session(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_form_session_patient ON aura.m18_form_session(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_form_session_visit ON aura.m18_form_session(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_form_session_status ON aura.m18_form_session(status);
CREATE INDEX IF NOT EXISTS idx_m18_form_session_owner ON aura.m18_form_session(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_form_session_updated_at ON aura.m18_form_session;
CREATE TRIGGER trg_m18_form_session_updated_at BEFORE UPDATE ON aura.m18_form_session FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_patient_instruction (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'PatientInstruction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_patient_instruction_tenant ON aura.m18_patient_instruction(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_patient_instruction_patient ON aura.m18_patient_instruction(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_patient_instruction_visit ON aura.m18_patient_instruction(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_patient_instruction_status ON aura.m18_patient_instruction(status);
CREATE INDEX IF NOT EXISTS idx_m18_patient_instruction_owner ON aura.m18_patient_instruction(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_patient_instruction_updated_at ON aura.m18_patient_instruction;
CREATE TRIGGER trg_m18_patient_instruction_updated_at BEFORE UPDATE ON aura.m18_patient_instruction FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_wait_update (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'WaitUpdate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_wait_update_tenant ON aura.m18_wait_update(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_wait_update_patient ON aura.m18_wait_update(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_wait_update_visit ON aura.m18_wait_update(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_wait_update_status ON aura.m18_wait_update(status);
CREATE INDEX IF NOT EXISTS idx_m18_wait_update_owner ON aura.m18_wait_update(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_wait_update_updated_at ON aura.m18_wait_update;
CREATE TRIGGER trg_m18_wait_update_updated_at BEFORE UPDATE ON aura.m18_wait_update FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m18_digital_access_barrier (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M18',
  object_type TEXT NOT NULL DEFAULT 'DigitalAccessBarrier',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m18_digital_access_barrier_tenant ON aura.m18_digital_access_barrier(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m18_digital_access_barrier_patient ON aura.m18_digital_access_barrier(patient_id);
CREATE INDEX IF NOT EXISTS idx_m18_digital_access_barrier_visit ON aura.m18_digital_access_barrier(visit_id);
CREATE INDEX IF NOT EXISTS idx_m18_digital_access_barrier_status ON aura.m18_digital_access_barrier(status);
CREATE INDEX IF NOT EXISTS idx_m18_digital_access_barrier_owner ON aura.m18_digital_access_barrier(owner_user_id);
DROP TRIGGER IF EXISTS trg_m18_digital_access_barrier_updated_at ON aura.m18_digital_access_barrier;
CREATE TRIGGER trg_m18_digital_access_barrier_updated_at BEFORE UPDATE ON aura.m18_digital_access_barrier FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_flow_snapshot (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'FlowSnapshot',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_flow_snapshot_tenant ON aura.m19_flow_snapshot(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_flow_snapshot_patient ON aura.m19_flow_snapshot(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_flow_snapshot_visit ON aura.m19_flow_snapshot(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_flow_snapshot_status ON aura.m19_flow_snapshot(status);
CREATE INDEX IF NOT EXISTS idx_m19_flow_snapshot_owner ON aura.m19_flow_snapshot(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_flow_snapshot_updated_at ON aura.m19_flow_snapshot;
CREATE TRIGGER trg_m19_flow_snapshot_updated_at BEFORE UPDATE ON aura.m19_flow_snapshot FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_delay_prediction (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'DelayPrediction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_delay_prediction_tenant ON aura.m19_delay_prediction(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_delay_prediction_patient ON aura.m19_delay_prediction(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_delay_prediction_visit ON aura.m19_delay_prediction(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_delay_prediction_status ON aura.m19_delay_prediction(status);
CREATE INDEX IF NOT EXISTS idx_m19_delay_prediction_owner ON aura.m19_delay_prediction(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_delay_prediction_updated_at ON aura.m19_delay_prediction;
CREATE TRIGGER trg_m19_delay_prediction_updated_at BEFORE UPDATE ON aura.m19_delay_prediction FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_optimization_recommendation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'OptimizationRecommendation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_optimization_recommendation_tenant ON aura.m19_optimization_recommendation(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_optimization_recommendation_patient ON aura.m19_optimization_recommendation(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_optimization_recommendation_visit ON aura.m19_optimization_recommendation(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_optimization_recommendation_status ON aura.m19_optimization_recommendation(status);
CREATE INDEX IF NOT EXISTS idx_m19_optimization_recommendation_owner ON aura.m19_optimization_recommendation(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_optimization_recommendation_updated_at ON aura.m19_optimization_recommendation;
CREATE TRIGGER trg_m19_optimization_recommendation_updated_at BEFORE UPDATE ON aura.m19_optimization_recommendation FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_intervention (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'Intervention',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_intervention_tenant ON aura.m19_intervention(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_intervention_patient ON aura.m19_intervention(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_intervention_visit ON aura.m19_intervention(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_intervention_status ON aura.m19_intervention(status);
CREATE INDEX IF NOT EXISTS idx_m19_intervention_owner ON aura.m19_intervention(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_intervention_updated_at ON aura.m19_intervention;
CREATE TRIGGER trg_m19_intervention_updated_at BEFORE UPDATE ON aura.m19_intervention FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_staff_load (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'StaffLoad',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_staff_load_tenant ON aura.m19_staff_load(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_staff_load_patient ON aura.m19_staff_load(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_staff_load_visit ON aura.m19_staff_load(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_staff_load_status ON aura.m19_staff_load(status);
CREATE INDEX IF NOT EXISTS idx_m19_staff_load_owner ON aura.m19_staff_load(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_staff_load_updated_at ON aura.m19_staff_load;
CREATE TRIGGER trg_m19_staff_load_updated_at BEFORE UPDATE ON aura.m19_staff_load FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m19_capacity_simulation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M19',
  object_type TEXT NOT NULL DEFAULT 'CapacitySimulation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m19_capacity_simulation_tenant ON aura.m19_capacity_simulation(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m19_capacity_simulation_patient ON aura.m19_capacity_simulation(patient_id);
CREATE INDEX IF NOT EXISTS idx_m19_capacity_simulation_visit ON aura.m19_capacity_simulation(visit_id);
CREATE INDEX IF NOT EXISTS idx_m19_capacity_simulation_status ON aura.m19_capacity_simulation(status);
CREATE INDEX IF NOT EXISTS idx_m19_capacity_simulation_owner ON aura.m19_capacity_simulation(owner_user_id);
DROP TRIGGER IF EXISTS trg_m19_capacity_simulation_updated_at ON aura.m19_capacity_simulation;
CREATE TRIGGER trg_m19_capacity_simulation_updated_at BEFORE UPDATE ON aura.m19_capacity_simulation FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_room (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'Room',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_room_tenant ON aura.m20_room(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_patient ON aura.m20_room(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_visit ON aura.m20_room(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_status ON aura.m20_room(status);
CREATE INDEX IF NOT EXISTS idx_m20_room_owner ON aura.m20_room(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_room_updated_at ON aura.m20_room;
CREATE TRIGGER trg_m20_room_updated_at BEFORE UPDATE ON aura.m20_room FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_room_capability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'RoomCapability',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_room_capability_tenant ON aura.m20_room_capability(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_capability_patient ON aura.m20_room_capability(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_capability_visit ON aura.m20_room_capability(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_room_capability_status ON aura.m20_room_capability(status);
CREATE INDEX IF NOT EXISTS idx_m20_room_capability_owner ON aura.m20_room_capability(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_room_capability_updated_at ON aura.m20_room_capability;
CREATE TRIGGER trg_m20_room_capability_updated_at BEFORE UPDATE ON aura.m20_room_capability FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_asset (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'Asset',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_asset_tenant ON aura.m20_asset(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_patient ON aura.m20_asset(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_visit ON aura.m20_asset(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_status ON aura.m20_asset(status);
CREATE INDEX IF NOT EXISTS idx_m20_asset_owner ON aura.m20_asset(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_asset_updated_at ON aura.m20_asset;
CREATE TRIGGER trg_m20_asset_updated_at BEFORE UPDATE ON aura.m20_asset FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_asset_assignment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'AssetAssignment',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_asset_assignment_tenant ON aura.m20_asset_assignment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_assignment_patient ON aura.m20_asset_assignment(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_assignment_visit ON aura.m20_asset_assignment(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_asset_assignment_status ON aura.m20_asset_assignment(status);
CREATE INDEX IF NOT EXISTS idx_m20_asset_assignment_owner ON aura.m20_asset_assignment(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_asset_assignment_updated_at ON aura.m20_asset_assignment;
CREATE TRIGGER trg_m20_asset_assignment_updated_at BEFORE UPDATE ON aura.m20_asset_assignment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_supply_item (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'SupplyItem',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_supply_item_tenant ON aura.m20_supply_item(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_supply_item_patient ON aura.m20_supply_item(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_supply_item_visit ON aura.m20_supply_item(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_supply_item_status ON aura.m20_supply_item(status);
CREATE INDEX IF NOT EXISTS idx_m20_supply_item_owner ON aura.m20_supply_item(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_supply_item_updated_at ON aura.m20_supply_item;
CREATE TRIGGER trg_m20_supply_item_updated_at BEFORE UPDATE ON aura.m20_supply_item FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_inventory_level (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'InventoryLevel',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_inventory_level_tenant ON aura.m20_inventory_level(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_inventory_level_patient ON aura.m20_inventory_level(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_inventory_level_visit ON aura.m20_inventory_level(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_inventory_level_status ON aura.m20_inventory_level(status);
CREATE INDEX IF NOT EXISTS idx_m20_inventory_level_owner ON aura.m20_inventory_level(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_inventory_level_updated_at ON aura.m20_inventory_level;
CREATE TRIGGER trg_m20_inventory_level_updated_at BEFORE UPDATE ON aura.m20_inventory_level FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_maintenance_task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'MaintenanceTask',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_maintenance_task_tenant ON aura.m20_maintenance_task(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_maintenance_task_patient ON aura.m20_maintenance_task(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_maintenance_task_visit ON aura.m20_maintenance_task(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_maintenance_task_status ON aura.m20_maintenance_task(status);
CREATE INDEX IF NOT EXISTS idx_m20_maintenance_task_owner ON aura.m20_maintenance_task(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_maintenance_task_updated_at ON aura.m20_maintenance_task;
CREATE TRIGGER trg_m20_maintenance_task_updated_at BEFORE UPDATE ON aura.m20_maintenance_task FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m20_equipment_use_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M20',
  object_type TEXT NOT NULL DEFAULT 'EquipmentUseEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m20_equipment_use_event_tenant ON aura.m20_equipment_use_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m20_equipment_use_event_patient ON aura.m20_equipment_use_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m20_equipment_use_event_visit ON aura.m20_equipment_use_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m20_equipment_use_event_status ON aura.m20_equipment_use_event(status);
CREATE INDEX IF NOT EXISTS idx_m20_equipment_use_event_owner ON aura.m20_equipment_use_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m20_equipment_use_event_updated_at ON aura.m20_equipment_use_event;
CREATE TRIGGER trg_m20_equipment_use_event_updated_at BEFORE UPDATE ON aura.m20_equipment_use_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_charge_candidate (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'ChargeCandidate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_charge_candidate_tenant ON aura.m21_charge_candidate(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_charge_candidate_patient ON aura.m21_charge_candidate(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_charge_candidate_visit ON aura.m21_charge_candidate(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_charge_candidate_status ON aura.m21_charge_candidate(status);
CREATE INDEX IF NOT EXISTS idx_m21_charge_candidate_owner ON aura.m21_charge_candidate(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_charge_candidate_updated_at ON aura.m21_charge_candidate;
CREATE TRIGGER trg_m21_charge_candidate_updated_at BEFORE UPDATE ON aura.m21_charge_candidate FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_claim_readiness_score (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'ClaimReadinessScore',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_claim_readiness_score_tenant ON aura.m21_claim_readiness_score(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_claim_readiness_score_patient ON aura.m21_claim_readiness_score(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_claim_readiness_score_visit ON aura.m21_claim_readiness_score(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_claim_readiness_score_status ON aura.m21_claim_readiness_score(status);
CREATE INDEX IF NOT EXISTS idx_m21_claim_readiness_score_owner ON aura.m21_claim_readiness_score(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_claim_readiness_score_updated_at ON aura.m21_claim_readiness_score;
CREATE TRIGGER trg_m21_claim_readiness_score_updated_at BEFORE UPDATE ON aura.m21_claim_readiness_score FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_documentation_hold (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'DocumentationHold',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_documentation_hold_tenant ON aura.m21_documentation_hold(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_documentation_hold_patient ON aura.m21_documentation_hold(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_documentation_hold_visit ON aura.m21_documentation_hold(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_documentation_hold_status ON aura.m21_documentation_hold(status);
CREATE INDEX IF NOT EXISTS idx_m21_documentation_hold_owner ON aura.m21_documentation_hold(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_documentation_hold_updated_at ON aura.m21_documentation_hold;
CREATE TRIGGER trg_m21_documentation_hold_updated_at BEFORE UPDATE ON aura.m21_documentation_hold FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_modifier_prompt (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'ModifierPrompt',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_modifier_prompt_tenant ON aura.m21_modifier_prompt(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_modifier_prompt_patient ON aura.m21_modifier_prompt(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_modifier_prompt_visit ON aura.m21_modifier_prompt(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_modifier_prompt_status ON aura.m21_modifier_prompt(status);
CREATE INDEX IF NOT EXISTS idx_m21_modifier_prompt_owner ON aura.m21_modifier_prompt(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_modifier_prompt_updated_at ON aura.m21_modifier_prompt;
CREATE TRIGGER trg_m21_modifier_prompt_updated_at BEFORE UPDATE ON aura.m21_modifier_prompt FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_coding_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'CodingReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_coding_review_tenant ON aura.m21_coding_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_coding_review_patient ON aura.m21_coding_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_coding_review_visit ON aura.m21_coding_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_coding_review_status ON aura.m21_coding_review(status);
CREATE INDEX IF NOT EXISTS idx_m21_coding_review_owner ON aura.m21_coding_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_coding_review_updated_at ON aura.m21_coding_review;
CREATE TRIGGER trg_m21_coding_review_updated_at BEFORE UPDATE ON aura.m21_coding_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_denial_case (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'DenialCase',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_denial_case_tenant ON aura.m21_denial_case(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_case_patient ON aura.m21_denial_case(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_case_visit ON aura.m21_denial_case(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_case_status ON aura.m21_denial_case(status);
CREATE INDEX IF NOT EXISTS idx_m21_denial_case_owner ON aura.m21_denial_case(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_denial_case_updated_at ON aura.m21_denial_case;
CREATE TRIGGER trg_m21_denial_case_updated_at BEFORE UPDATE ON aura.m21_denial_case FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m21_denial_fix (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M21',
  object_type TEXT NOT NULL DEFAULT 'DenialFix',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m21_denial_fix_tenant ON aura.m21_denial_fix(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_fix_patient ON aura.m21_denial_fix(patient_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_fix_visit ON aura.m21_denial_fix(visit_id);
CREATE INDEX IF NOT EXISTS idx_m21_denial_fix_status ON aura.m21_denial_fix(status);
CREATE INDEX IF NOT EXISTS idx_m21_denial_fix_owner ON aura.m21_denial_fix(owner_user_id);
DROP TRIGGER IF EXISTS trg_m21_denial_fix_updated_at ON aura.m21_denial_fix;
CREATE TRIGGER trg_m21_denial_fix_updated_at BEFORE UPDATE ON aura.m21_denial_fix FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_metric_definition (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'MetricDefinition',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_metric_definition_tenant ON aura.m22_metric_definition(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_definition_patient ON aura.m22_metric_definition(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_definition_visit ON aura.m22_metric_definition(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_definition_status ON aura.m22_metric_definition(status);
CREATE INDEX IF NOT EXISTS idx_m22_metric_definition_owner ON aura.m22_metric_definition(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_metric_definition_updated_at ON aura.m22_metric_definition;
CREATE TRIGGER trg_m22_metric_definition_updated_at BEFORE UPDATE ON aura.m22_metric_definition FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_metric_value (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'MetricValue',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_metric_value_tenant ON aura.m22_metric_value(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_value_patient ON aura.m22_metric_value(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_value_visit ON aura.m22_metric_value(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_metric_value_status ON aura.m22_metric_value(status);
CREATE INDEX IF NOT EXISTS idx_m22_metric_value_owner ON aura.m22_metric_value(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_metric_value_updated_at ON aura.m22_metric_value;
CREATE TRIGGER trg_m22_metric_value_updated_at BEFORE UPDATE ON aura.m22_metric_value FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_dashboard (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'Dashboard',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_dashboard_tenant ON aura.m22_dashboard(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_dashboard_patient ON aura.m22_dashboard(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_dashboard_visit ON aura.m22_dashboard(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_dashboard_status ON aura.m22_dashboard(status);
CREATE INDEX IF NOT EXISTS idx_m22_dashboard_owner ON aura.m22_dashboard(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_dashboard_updated_at ON aura.m22_dashboard;
CREATE TRIGGER trg_m22_dashboard_updated_at BEFORE UPDATE ON aura.m22_dashboard FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_cohort (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'Cohort',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_cohort_tenant ON aura.m22_cohort(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_cohort_patient ON aura.m22_cohort(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_cohort_visit ON aura.m22_cohort(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_cohort_status ON aura.m22_cohort(status);
CREATE INDEX IF NOT EXISTS idx_m22_cohort_owner ON aura.m22_cohort(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_cohort_updated_at ON aura.m22_cohort;
CREATE TRIGGER trg_m22_cohort_updated_at BEFORE UPDATE ON aura.m22_cohort FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_benchmark (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'Benchmark',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_benchmark_tenant ON aura.m22_benchmark(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_benchmark_patient ON aura.m22_benchmark(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_benchmark_visit ON aura.m22_benchmark(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_benchmark_status ON aura.m22_benchmark(status);
CREATE INDEX IF NOT EXISTS idx_m22_benchmark_owner ON aura.m22_benchmark(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_benchmark_updated_at ON aura.m22_benchmark;
CREATE TRIGGER trg_m22_benchmark_updated_at BEFORE UPDATE ON aura.m22_benchmark FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_equity_stratifier (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'EquityStratifier',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_equity_stratifier_tenant ON aura.m22_equity_stratifier(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_equity_stratifier_patient ON aura.m22_equity_stratifier(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_equity_stratifier_visit ON aura.m22_equity_stratifier(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_equity_stratifier_status ON aura.m22_equity_stratifier(status);
CREATE INDEX IF NOT EXISTS idx_m22_equity_stratifier_owner ON aura.m22_equity_stratifier(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_equity_stratifier_updated_at ON aura.m22_equity_stratifier;
CREATE TRIGGER trg_m22_equity_stratifier_updated_at BEFORE UPDATE ON aura.m22_equity_stratifier FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m22_insight (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M22',
  object_type TEXT NOT NULL DEFAULT 'Insight',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m22_insight_tenant ON aura.m22_insight(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m22_insight_patient ON aura.m22_insight(patient_id);
CREATE INDEX IF NOT EXISTS idx_m22_insight_visit ON aura.m22_insight(visit_id);
CREATE INDEX IF NOT EXISTS idx_m22_insight_status ON aura.m22_insight(status);
CREATE INDEX IF NOT EXISTS idx_m22_insight_owner ON aura.m22_insight(owner_user_id);
DROP TRIGGER IF EXISTS trg_m22_insight_updated_at ON aura.m22_insight;
CREATE TRIGGER trg_m22_insight_updated_at BEFORE UPDATE ON aura.m22_insight FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_ai_agent (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'AiAgent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_ai_agent_tenant ON aura.m23_ai_agent(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_agent_patient ON aura.m23_ai_agent(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_agent_visit ON aura.m23_ai_agent(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_agent_status ON aura.m23_ai_agent(status);
CREATE INDEX IF NOT EXISTS idx_m23_ai_agent_owner ON aura.m23_ai_agent(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_ai_agent_updated_at ON aura.m23_ai_agent;
CREATE TRIGGER trg_m23_ai_agent_updated_at BEFORE UPDATE ON aura.m23_ai_agent FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_prompt_template (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'PromptTemplate',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_prompt_template_tenant ON aura.m23_prompt_template(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_prompt_template_patient ON aura.m23_prompt_template(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_prompt_template_visit ON aura.m23_prompt_template(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_prompt_template_status ON aura.m23_prompt_template(status);
CREATE INDEX IF NOT EXISTS idx_m23_prompt_template_owner ON aura.m23_prompt_template(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_prompt_template_updated_at ON aura.m23_prompt_template;
CREATE TRIGGER trg_m23_prompt_template_updated_at BEFORE UPDATE ON aura.m23_prompt_template FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_rag_corpus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'RagCorpus',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_rag_corpus_tenant ON aura.m23_rag_corpus(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_rag_corpus_patient ON aura.m23_rag_corpus(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_rag_corpus_visit ON aura.m23_rag_corpus(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_rag_corpus_status ON aura.m23_rag_corpus(status);
CREATE INDEX IF NOT EXISTS idx_m23_rag_corpus_owner ON aura.m23_rag_corpus(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_rag_corpus_updated_at ON aura.m23_rag_corpus;
CREATE TRIGGER trg_m23_rag_corpus_updated_at BEFORE UPDATE ON aura.m23_rag_corpus FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_tool_call (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'ToolCall',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_tool_call_tenant ON aura.m23_tool_call(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_tool_call_patient ON aura.m23_tool_call(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_tool_call_visit ON aura.m23_tool_call(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_tool_call_status ON aura.m23_tool_call(status);
CREATE INDEX IF NOT EXISTS idx_m23_tool_call_owner ON aura.m23_tool_call(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_tool_call_updated_at ON aura.m23_tool_call;
CREATE TRIGGER trg_m23_tool_call_updated_at BEFORE UPDATE ON aura.m23_tool_call FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_ai_output (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'AiOutput',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_ai_output_tenant ON aura.m23_ai_output(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_output_patient ON aura.m23_ai_output(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_output_visit ON aura.m23_ai_output(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_output_status ON aura.m23_ai_output(status);
CREATE INDEX IF NOT EXISTS idx_m23_ai_output_owner ON aura.m23_ai_output(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_ai_output_updated_at ON aura.m23_ai_output;
CREATE TRIGGER trg_m23_ai_output_updated_at BEFORE UPDATE ON aura.m23_ai_output FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_human_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'HumanReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_human_review_tenant ON aura.m23_human_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_human_review_patient ON aura.m23_human_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_human_review_visit ON aura.m23_human_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_human_review_status ON aura.m23_human_review(status);
CREATE INDEX IF NOT EXISTS idx_m23_human_review_owner ON aura.m23_human_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_human_review_updated_at ON aura.m23_human_review;
CREATE TRIGGER trg_m23_human_review_updated_at BEFORE UPDATE ON aura.m23_human_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_model_evaluation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'ModelEvaluation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_model_evaluation_tenant ON aura.m23_model_evaluation(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_model_evaluation_patient ON aura.m23_model_evaluation(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_model_evaluation_visit ON aura.m23_model_evaluation(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_model_evaluation_status ON aura.m23_model_evaluation(status);
CREATE INDEX IF NOT EXISTS idx_m23_model_evaluation_owner ON aura.m23_model_evaluation(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_model_evaluation_updated_at ON aura.m23_model_evaluation;
CREATE TRIGGER trg_m23_model_evaluation_updated_at BEFORE UPDATE ON aura.m23_model_evaluation FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m23_ai_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M23',
  object_type TEXT NOT NULL DEFAULT 'AiAuditLog',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m23_ai_audit_log_tenant ON aura.m23_ai_audit_log(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_audit_log_patient ON aura.m23_ai_audit_log(patient_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_audit_log_visit ON aura.m23_ai_audit_log(visit_id);
CREATE INDEX IF NOT EXISTS idx_m23_ai_audit_log_status ON aura.m23_ai_audit_log(status);
CREATE INDEX IF NOT EXISTS idx_m23_ai_audit_log_owner ON aura.m23_ai_audit_log(owner_user_id);
DROP TRIGGER IF EXISTS trg_m23_ai_audit_log_updated_at ON aura.m23_ai_audit_log;
CREATE TRIGGER trg_m23_ai_audit_log_updated_at BEFORE UPDATE ON aura.m23_ai_audit_log FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_model_card (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'ModelCard',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_model_card_tenant ON aura.m24_model_card(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_model_card_patient ON aura.m24_model_card(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_model_card_visit ON aura.m24_model_card(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_model_card_status ON aura.m24_model_card(status);
CREATE INDEX IF NOT EXISTS idx_m24_model_card_owner ON aura.m24_model_card(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_model_card_updated_at ON aura.m24_model_card;
CREATE TRIGGER trg_m24_model_card_updated_at BEFORE UPDATE ON aura.m24_model_card FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_ai_risk_assessment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'AiRiskAssessment',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_ai_risk_assessment_tenant ON aura.m24_ai_risk_assessment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_ai_risk_assessment_patient ON aura.m24_ai_risk_assessment(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_ai_risk_assessment_visit ON aura.m24_ai_risk_assessment(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_ai_risk_assessment_status ON aura.m24_ai_risk_assessment(status);
CREATE INDEX IF NOT EXISTS idx_m24_ai_risk_assessment_owner ON aura.m24_ai_risk_assessment(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_ai_risk_assessment_updated_at ON aura.m24_ai_risk_assessment;
CREATE TRIGGER trg_m24_ai_risk_assessment_updated_at BEFORE UPDATE ON aura.m24_ai_risk_assessment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_governance_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'GovernanceReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_governance_review_tenant ON aura.m24_governance_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_governance_review_patient ON aura.m24_governance_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_governance_review_visit ON aura.m24_governance_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_governance_review_status ON aura.m24_governance_review(status);
CREATE INDEX IF NOT EXISTS idx_m24_governance_review_owner ON aura.m24_governance_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_governance_review_updated_at ON aura.m24_governance_review;
CREATE TRIGGER trg_m24_governance_review_updated_at BEFORE UPDATE ON aura.m24_governance_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_compliance_evidence_pack (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'ComplianceEvidencePack',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_compliance_evidence_pack_tenant ON aura.m24_compliance_evidence_pack(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_compliance_evidence_pack_patient ON aura.m24_compliance_evidence_pack(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_compliance_evidence_pack_visit ON aura.m24_compliance_evidence_pack(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_compliance_evidence_pack_status ON aura.m24_compliance_evidence_pack(status);
CREATE INDEX IF NOT EXISTS idx_m24_compliance_evidence_pack_owner ON aura.m24_compliance_evidence_pack(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_compliance_evidence_pack_updated_at ON aura.m24_compliance_evidence_pack;
CREATE TRIGGER trg_m24_compliance_evidence_pack_updated_at BEFORE UPDATE ON aura.m24_compliance_evidence_pack FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_regulatory_boundary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'RegulatoryBoundary',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_regulatory_boundary_tenant ON aura.m24_regulatory_boundary(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_regulatory_boundary_patient ON aura.m24_regulatory_boundary(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_regulatory_boundary_visit ON aura.m24_regulatory_boundary(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_regulatory_boundary_status ON aura.m24_regulatory_boundary(status);
CREATE INDEX IF NOT EXISTS idx_m24_regulatory_boundary_owner ON aura.m24_regulatory_boundary(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_regulatory_boundary_updated_at ON aura.m24_regulatory_boundary;
CREATE TRIGGER trg_m24_regulatory_boundary_updated_at BEFORE UPDATE ON aura.m24_regulatory_boundary FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m24_safety_incident (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M24',
  object_type TEXT NOT NULL DEFAULT 'SafetyIncident',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m24_safety_incident_tenant ON aura.m24_safety_incident(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m24_safety_incident_patient ON aura.m24_safety_incident(patient_id);
CREATE INDEX IF NOT EXISTS idx_m24_safety_incident_visit ON aura.m24_safety_incident(visit_id);
CREATE INDEX IF NOT EXISTS idx_m24_safety_incident_status ON aura.m24_safety_incident(status);
CREATE INDEX IF NOT EXISTS idx_m24_safety_incident_owner ON aura.m24_safety_incident(owner_user_id);
DROP TRIGGER IF EXISTS trg_m24_safety_incident_updated_at ON aura.m24_safety_incident;
CREATE TRIGGER trg_m24_safety_incident_updated_at BEFORE UPDATE ON aura.m24_safety_incident FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_integration_connection (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'IntegrationConnection',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_integration_connection_tenant ON aura.m25_integration_connection(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_connection_patient ON aura.m25_integration_connection(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_connection_visit ON aura.m25_integration_connection(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_connection_status ON aura.m25_integration_connection(status);
CREATE INDEX IF NOT EXISTS idx_m25_integration_connection_owner ON aura.m25_integration_connection(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_integration_connection_updated_at ON aura.m25_integration_connection;
CREATE TRIGGER trg_m25_integration_connection_updated_at BEFORE UPDATE ON aura.m25_integration_connection FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_adapter (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'Adapter',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_adapter_tenant ON aura.m25_adapter(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_adapter_patient ON aura.m25_adapter(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_adapter_visit ON aura.m25_adapter(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_adapter_status ON aura.m25_adapter(status);
CREATE INDEX IF NOT EXISTS idx_m25_adapter_owner ON aura.m25_adapter(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_adapter_updated_at ON aura.m25_adapter;
CREATE TRIGGER trg_m25_adapter_updated_at BEFORE UPDATE ON aura.m25_adapter FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_mapping_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'MappingProfile',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_mapping_profile_tenant ON aura.m25_mapping_profile(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_mapping_profile_patient ON aura.m25_mapping_profile(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_mapping_profile_visit ON aura.m25_mapping_profile(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_mapping_profile_status ON aura.m25_mapping_profile(status);
CREATE INDEX IF NOT EXISTS idx_m25_mapping_profile_owner ON aura.m25_mapping_profile(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_mapping_profile_updated_at ON aura.m25_mapping_profile;
CREATE TRIGGER trg_m25_mapping_profile_updated_at BEFORE UPDATE ON aura.m25_mapping_profile FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_sync_job (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'SyncJob',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_sync_job_tenant ON aura.m25_sync_job(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_sync_job_patient ON aura.m25_sync_job(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_sync_job_visit ON aura.m25_sync_job(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_sync_job_status ON aura.m25_sync_job(status);
CREATE INDEX IF NOT EXISTS idx_m25_sync_job_owner ON aura.m25_sync_job(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_sync_job_updated_at ON aura.m25_sync_job;
CREATE TRIGGER trg_m25_sync_job_updated_at BEFORE UPDATE ON aura.m25_sync_job FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_webhook_subscription (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'WebhookSubscription',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_webhook_subscription_tenant ON aura.m25_webhook_subscription(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_webhook_subscription_patient ON aura.m25_webhook_subscription(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_webhook_subscription_visit ON aura.m25_webhook_subscription(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_webhook_subscription_status ON aura.m25_webhook_subscription(status);
CREATE INDEX IF NOT EXISTS idx_m25_webhook_subscription_owner ON aura.m25_webhook_subscription(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_webhook_subscription_updated_at ON aura.m25_webhook_subscription;
CREATE TRIGGER trg_m25_webhook_subscription_updated_at BEFORE UPDATE ON aura.m25_webhook_subscription FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_dead_letter_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'DeadLetterEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_dead_letter_event_tenant ON aura.m25_dead_letter_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_dead_letter_event_patient ON aura.m25_dead_letter_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_dead_letter_event_visit ON aura.m25_dead_letter_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_dead_letter_event_status ON aura.m25_dead_letter_event(status);
CREATE INDEX IF NOT EXISTS idx_m25_dead_letter_event_owner ON aura.m25_dead_letter_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_dead_letter_event_updated_at ON aura.m25_dead_letter_event;
CREATE TRIGGER trg_m25_dead_letter_event_updated_at BEFORE UPDATE ON aura.m25_dead_letter_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m25_integration_error (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M25',
  object_type TEXT NOT NULL DEFAULT 'IntegrationError',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m25_integration_error_tenant ON aura.m25_integration_error(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_error_patient ON aura.m25_integration_error(patient_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_error_visit ON aura.m25_integration_error(visit_id);
CREATE INDEX IF NOT EXISTS idx_m25_integration_error_status ON aura.m25_integration_error(status);
CREATE INDEX IF NOT EXISTS idx_m25_integration_error_owner ON aura.m25_integration_error(owner_user_id);
DROP TRIGGER IF EXISTS trg_m25_integration_error_updated_at ON aura.m25_integration_error;
CREATE TRIGGER trg_m25_integration_error_updated_at BEFORE UPDATE ON aura.m25_integration_error FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_canonical_entity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'CanonicalEntity',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_canonical_entity_tenant ON aura.m26_canonical_entity(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_canonical_entity_patient ON aura.m26_canonical_entity(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_canonical_entity_visit ON aura.m26_canonical_entity(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_canonical_entity_status ON aura.m26_canonical_entity(status);
CREATE INDEX IF NOT EXISTS idx_m26_canonical_entity_owner ON aura.m26_canonical_entity(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_canonical_entity_updated_at ON aura.m26_canonical_entity;
CREATE TRIGGER trg_m26_canonical_entity_updated_at BEFORE UPDATE ON aura.m26_canonical_entity FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_graph_node (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'GraphNode',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_graph_node_tenant ON aura.m26_graph_node(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_node_patient ON aura.m26_graph_node(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_node_visit ON aura.m26_graph_node(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_node_status ON aura.m26_graph_node(status);
CREATE INDEX IF NOT EXISTS idx_m26_graph_node_owner ON aura.m26_graph_node(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_graph_node_updated_at ON aura.m26_graph_node;
CREATE TRIGGER trg_m26_graph_node_updated_at BEFORE UPDATE ON aura.m26_graph_node FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_graph_edge (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'GraphEdge',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_graph_edge_tenant ON aura.m26_graph_edge(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_edge_patient ON aura.m26_graph_edge(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_edge_visit ON aura.m26_graph_edge(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_graph_edge_status ON aura.m26_graph_edge(status);
CREATE INDEX IF NOT EXISTS idx_m26_graph_edge_owner ON aura.m26_graph_edge(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_graph_edge_updated_at ON aura.m26_graph_edge;
CREATE TRIGGER trg_m26_graph_edge_updated_at BEFORE UPDATE ON aura.m26_graph_edge FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_event_envelope (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'EventEnvelope',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_event_envelope_tenant ON aura.m26_event_envelope(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_event_envelope_patient ON aura.m26_event_envelope(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_event_envelope_visit ON aura.m26_event_envelope(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_event_envelope_status ON aura.m26_event_envelope(status);
CREATE INDEX IF NOT EXISTS idx_m26_event_envelope_owner ON aura.m26_event_envelope(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_event_envelope_updated_at ON aura.m26_event_envelope;
CREATE TRIGGER trg_m26_event_envelope_updated_at BEFORE UPDATE ON aura.m26_event_envelope FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_data_lineage_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'DataLineageRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_data_lineage_record_tenant ON aura.m26_data_lineage_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_data_lineage_record_patient ON aura.m26_data_lineage_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_data_lineage_record_visit ON aura.m26_data_lineage_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_data_lineage_record_status ON aura.m26_data_lineage_record(status);
CREATE INDEX IF NOT EXISTS idx_m26_data_lineage_record_owner ON aura.m26_data_lineage_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_data_lineage_record_updated_at ON aura.m26_data_lineage_record;
CREATE TRIGGER trg_m26_data_lineage_record_updated_at BEFORE UPDATE ON aura.m26_data_lineage_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_retention_policy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'RetentionPolicy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_retention_policy_tenant ON aura.m26_retention_policy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_retention_policy_patient ON aura.m26_retention_policy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_retention_policy_visit ON aura.m26_retention_policy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_retention_policy_status ON aura.m26_retention_policy(status);
CREATE INDEX IF NOT EXISTS idx_m26_retention_policy_owner ON aura.m26_retention_policy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_retention_policy_updated_at ON aura.m26_retention_policy;
CREATE TRIGGER trg_m26_retention_policy_updated_at BEFORE UPDATE ON aura.m26_retention_policy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m26_search_index_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M26',
  object_type TEXT NOT NULL DEFAULT 'SearchIndexRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m26_search_index_record_tenant ON aura.m26_search_index_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m26_search_index_record_patient ON aura.m26_search_index_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m26_search_index_record_visit ON aura.m26_search_index_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m26_search_index_record_status ON aura.m26_search_index_record(status);
CREATE INDEX IF NOT EXISTS idx_m26_search_index_record_owner ON aura.m26_search_index_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m26_search_index_record_updated_at ON aura.m26_search_index_record;
CREATE TRIGGER trg_m26_search_index_record_updated_at BEFORE UPDATE ON aura.m26_search_index_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_telehealth_session (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'TelehealthSession',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_telehealth_session_tenant ON aura.m27_telehealth_session(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_telehealth_session_patient ON aura.m27_telehealth_session(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_telehealth_session_visit ON aura.m27_telehealth_session(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_telehealth_session_status ON aura.m27_telehealth_session(status);
CREATE INDEX IF NOT EXISTS idx_m27_telehealth_session_owner ON aura.m27_telehealth_session(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_telehealth_session_updated_at ON aura.m27_telehealth_session;
CREATE TRIGGER trg_m27_telehealth_session_updated_at BEFORE UPDATE ON aura.m27_telehealth_session FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_virtual_rooming_checklist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'VirtualRoomingChecklist',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_virtual_rooming_checklist_tenant ON aura.m27_virtual_rooming_checklist(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_virtual_rooming_checklist_patient ON aura.m27_virtual_rooming_checklist(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_virtual_rooming_checklist_visit ON aura.m27_virtual_rooming_checklist(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_virtual_rooming_checklist_status ON aura.m27_virtual_rooming_checklist(status);
CREATE INDEX IF NOT EXISTS idx_m27_virtual_rooming_checklist_owner ON aura.m27_virtual_rooming_checklist(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_virtual_rooming_checklist_updated_at ON aura.m27_virtual_rooming_checklist;
CREATE TRIGGER trg_m27_virtual_rooming_checklist_updated_at BEFORE UPDATE ON aura.m27_virtual_rooming_checklist FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_remote_device (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'RemoteDevice',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_remote_device_tenant ON aura.m27_remote_device(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_device_patient ON aura.m27_remote_device(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_device_visit ON aura.m27_remote_device(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_device_status ON aura.m27_remote_device(status);
CREATE INDEX IF NOT EXISTS idx_m27_remote_device_owner ON aura.m27_remote_device(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_remote_device_updated_at ON aura.m27_remote_device;
CREATE TRIGGER trg_m27_remote_device_updated_at BEFORE UPDATE ON aura.m27_remote_device FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_device_reading (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'DeviceReading',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_device_reading_tenant ON aura.m27_device_reading(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_device_reading_patient ON aura.m27_device_reading(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_device_reading_visit ON aura.m27_device_reading(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_device_reading_status ON aura.m27_device_reading(status);
CREATE INDEX IF NOT EXISTS idx_m27_device_reading_owner ON aura.m27_device_reading(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_device_reading_updated_at ON aura.m27_device_reading;
CREATE TRIGGER trg_m27_device_reading_updated_at BEFORE UPDATE ON aura.m27_device_reading FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_remote_alert (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'RemoteAlert',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_remote_alert_tenant ON aura.m27_remote_alert(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_alert_patient ON aura.m27_remote_alert(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_alert_visit ON aura.m27_remote_alert(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_remote_alert_status ON aura.m27_remote_alert(status);
CREATE INDEX IF NOT EXISTS idx_m27_remote_alert_owner ON aura.m27_remote_alert(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_remote_alert_updated_at ON aura.m27_remote_alert;
CREATE TRIGGER trg_m27_remote_alert_updated_at BEFORE UPDATE ON aura.m27_remote_alert FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m27_hybrid_visit_conversion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M27',
  object_type TEXT NOT NULL DEFAULT 'HybridVisitConversion',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m27_hybrid_visit_conversion_tenant ON aura.m27_hybrid_visit_conversion(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m27_hybrid_visit_conversion_patient ON aura.m27_hybrid_visit_conversion(patient_id);
CREATE INDEX IF NOT EXISTS idx_m27_hybrid_visit_conversion_visit ON aura.m27_hybrid_visit_conversion(visit_id);
CREATE INDEX IF NOT EXISTS idx_m27_hybrid_visit_conversion_status ON aura.m27_hybrid_visit_conversion(status);
CREATE INDEX IF NOT EXISTS idx_m27_hybrid_visit_conversion_owner ON aura.m27_hybrid_visit_conversion(owner_user_id);
DROP TRIGGER IF EXISTS trg_m27_hybrid_visit_conversion_updated_at ON aura.m27_hybrid_visit_conversion;
CREATE TRIGGER trg_m27_hybrid_visit_conversion_updated_at BEFORE UPDATE ON aura.m27_hybrid_visit_conversion FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule_set (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'RuleSet',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_set_tenant ON aura.m28_rule_set(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_set_patient ON aura.m28_rule_set(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_set_visit ON aura.m28_rule_set(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_set_status ON aura.m28_rule_set(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_set_owner ON aura.m28_rule_set(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_set_updated_at ON aura.m28_rule_set;
CREATE TRIGGER trg_m28_rule_set_updated_at BEFORE UPDATE ON aura.m28_rule_set FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'Rule',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_tenant ON aura.m28_rule(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_patient ON aura.m28_rule(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_visit ON aura.m28_rule(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_status ON aura.m28_rule(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_owner ON aura.m28_rule(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_updated_at ON aura.m28_rule;
CREATE TRIGGER trg_m28_rule_updated_at BEFORE UPDATE ON aura.m28_rule FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule_condition (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'RuleCondition',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_condition_tenant ON aura.m28_rule_condition(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_condition_patient ON aura.m28_rule_condition(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_condition_visit ON aura.m28_rule_condition(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_condition_status ON aura.m28_rule_condition(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_condition_owner ON aura.m28_rule_condition(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_condition_updated_at ON aura.m28_rule_condition;
CREATE TRIGGER trg_m28_rule_condition_updated_at BEFORE UPDATE ON aura.m28_rule_condition FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule_action (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'RuleAction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_action_tenant ON aura.m28_rule_action(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_action_patient ON aura.m28_rule_action(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_action_visit ON aura.m28_rule_action(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_action_status ON aura.m28_rule_action(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_action_owner ON aura.m28_rule_action(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_action_updated_at ON aura.m28_rule_action;
CREATE TRIGGER trg_m28_rule_action_updated_at BEFORE UPDATE ON aura.m28_rule_action FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule_simulation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'RuleSimulation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_simulation_tenant ON aura.m28_rule_simulation(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_simulation_patient ON aura.m28_rule_simulation(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_simulation_visit ON aura.m28_rule_simulation(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_simulation_status ON aura.m28_rule_simulation(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_simulation_owner ON aura.m28_rule_simulation(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_simulation_updated_at ON aura.m28_rule_simulation;
CREATE TRIGGER trg_m28_rule_simulation_updated_at BEFORE UPDATE ON aura.m28_rule_simulation FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_rule_decision_trace (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'RuleDecisionTrace',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_rule_decision_trace_tenant ON aura.m28_rule_decision_trace(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_decision_trace_patient ON aura.m28_rule_decision_trace(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_decision_trace_visit ON aura.m28_rule_decision_trace(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_rule_decision_trace_status ON aura.m28_rule_decision_trace(status);
CREATE INDEX IF NOT EXISTS idx_m28_rule_decision_trace_owner ON aura.m28_rule_decision_trace(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_rule_decision_trace_updated_at ON aura.m28_rule_decision_trace;
CREATE TRIGGER trg_m28_rule_decision_trace_updated_at BEFORE UPDATE ON aura.m28_rule_decision_trace FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m28_approval_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M28',
  object_type TEXT NOT NULL DEFAULT 'ApprovalRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m28_approval_record_tenant ON aura.m28_approval_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m28_approval_record_patient ON aura.m28_approval_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m28_approval_record_visit ON aura.m28_approval_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m28_approval_record_status ON aura.m28_approval_record(status);
CREATE INDEX IF NOT EXISTS idx_m28_approval_record_owner ON aura.m28_approval_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m28_approval_record_updated_at ON aura.m28_approval_record;
CREATE TRIGGER trg_m28_approval_record_updated_at BEFORE UPDATE ON aura.m28_approval_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_defect (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'Defect',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_defect_tenant ON aura.m29_defect(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_defect_patient ON aura.m29_defect(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_defect_visit ON aura.m29_defect(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_defect_status ON aura.m29_defect(status);
CREATE INDEX IF NOT EXISTS idx_m29_defect_owner ON aura.m29_defect(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_defect_updated_at ON aura.m29_defect;
CREATE TRIGGER trg_m29_defect_updated_at BEFORE UPDATE ON aura.m29_defect FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_root_cause (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'RootCause',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_root_cause_tenant ON aura.m29_root_cause(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_root_cause_patient ON aura.m29_root_cause(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_root_cause_visit ON aura.m29_root_cause(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_root_cause_status ON aura.m29_root_cause(status);
CREATE INDEX IF NOT EXISTS idx_m29_root_cause_owner ON aura.m29_root_cause(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_root_cause_updated_at ON aura.m29_root_cause;
CREATE TRIGGER trg_m29_root_cause_updated_at BEFORE UPDATE ON aura.m29_root_cause FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_improvement_action (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'ImprovementAction',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_improvement_action_tenant ON aura.m29_improvement_action(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_improvement_action_patient ON aura.m29_improvement_action(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_improvement_action_visit ON aura.m29_improvement_action(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_improvement_action_status ON aura.m29_improvement_action(status);
CREATE INDEX IF NOT EXISTS idx_m29_improvement_action_owner ON aura.m29_improvement_action(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_improvement_action_updated_at ON aura.m29_improvement_action;
CREATE TRIGGER trg_m29_improvement_action_updated_at BEFORE UPDATE ON aura.m29_improvement_action FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_training_module (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'TrainingModule',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_training_module_tenant ON aura.m29_training_module(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_training_module_patient ON aura.m29_training_module(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_training_module_visit ON aura.m29_training_module(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_training_module_status ON aura.m29_training_module(status);
CREATE INDEX IF NOT EXISTS idx_m29_training_module_owner ON aura.m29_training_module(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_training_module_updated_at ON aura.m29_training_module;
CREATE TRIGGER trg_m29_training_module_updated_at BEFORE UPDATE ON aura.m29_training_module FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_playbook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'Playbook',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_playbook_tenant ON aura.m29_playbook(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_playbook_patient ON aura.m29_playbook(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_playbook_visit ON aura.m29_playbook(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_playbook_status ON aura.m29_playbook(status);
CREATE INDEX IF NOT EXISTS idx_m29_playbook_owner ON aura.m29_playbook(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_playbook_updated_at ON aura.m29_playbook;
CREATE TRIGGER trg_m29_playbook_updated_at BEFORE UPDATE ON aura.m29_playbook FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_reliability_metric (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'ReliabilityMetric',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_reliability_metric_tenant ON aura.m29_reliability_metric(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_reliability_metric_patient ON aura.m29_reliability_metric(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_reliability_metric_visit ON aura.m29_reliability_metric(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_reliability_metric_status ON aura.m29_reliability_metric(status);
CREATE INDEX IF NOT EXISTS idx_m29_reliability_metric_owner ON aura.m29_reliability_metric(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_reliability_metric_updated_at ON aura.m29_reliability_metric;
CREATE TRIGGER trg_m29_reliability_metric_updated_at BEFORE UPDATE ON aura.m29_reliability_metric FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m29_review_meeting (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M29',
  object_type TEXT NOT NULL DEFAULT 'ReviewMeeting',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m29_review_meeting_tenant ON aura.m29_review_meeting(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m29_review_meeting_patient ON aura.m29_review_meeting(patient_id);
CREATE INDEX IF NOT EXISTS idx_m29_review_meeting_visit ON aura.m29_review_meeting(visit_id);
CREATE INDEX IF NOT EXISTS idx_m29_review_meeting_status ON aura.m29_review_meeting(status);
CREATE INDEX IF NOT EXISTS idx_m29_review_meeting_owner ON aura.m29_review_meeting(owner_user_id);
DROP TRIGGER IF EXISTS trg_m29_review_meeting_updated_at ON aura.m29_review_meeting;
CREATE TRIGGER trg_m29_review_meeting_updated_at BEFORE UPDATE ON aura.m29_review_meeting FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_service_playbook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'ServicePlaybook',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_service_playbook_tenant ON aura.m30_service_playbook(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_playbook_patient ON aura.m30_service_playbook(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_playbook_visit ON aura.m30_service_playbook(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_playbook_status ON aura.m30_service_playbook(status);
CREATE INDEX IF NOT EXISTS idx_m30_service_playbook_owner ON aura.m30_service_playbook(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_service_playbook_updated_at ON aura.m30_service_playbook;
CREATE TRIGGER trg_m30_service_playbook_updated_at BEFORE UPDATE ON aura.m30_service_playbook FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_service_checklist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'ServiceChecklist',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_service_checklist_tenant ON aura.m30_service_checklist(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_checklist_patient ON aura.m30_service_checklist(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_checklist_visit ON aura.m30_service_checklist(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_checklist_status ON aura.m30_service_checklist(status);
CREATE INDEX IF NOT EXISTS idx_m30_service_checklist_owner ON aura.m30_service_checklist(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_service_checklist_updated_at ON aura.m30_service_checklist;
CREATE TRIGGER trg_m30_service_checklist_updated_at BEFORE UPDATE ON aura.m30_service_checklist FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_service_state (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'ServiceState',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_service_state_tenant ON aura.m30_service_state(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_state_patient ON aura.m30_service_state(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_state_visit ON aura.m30_service_state(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_state_status ON aura.m30_service_state(status);
CREATE INDEX IF NOT EXISTS idx_m30_service_state_owner ON aura.m30_service_state(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_service_state_updated_at ON aura.m30_service_state;
CREATE TRIGGER trg_m30_service_state_updated_at BEFORE UPDATE ON aura.m30_service_state FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_playbook_version (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'PlaybookVersion',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_version_tenant ON aura.m30_playbook_version(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_version_patient ON aura.m30_playbook_version(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_version_visit ON aura.m30_playbook_version(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_version_status ON aura.m30_playbook_version(status);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_version_owner ON aura.m30_playbook_version(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_playbook_version_updated_at ON aura.m30_playbook_version;
CREATE TRIGGER trg_m30_playbook_version_updated_at BEFORE UPDATE ON aura.m30_playbook_version FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_service_opportunity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'ServiceOpportunity',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_service_opportunity_tenant ON aura.m30_service_opportunity(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_opportunity_patient ON aura.m30_service_opportunity(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_opportunity_visit ON aura.m30_service_opportunity(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_opportunity_status ON aura.m30_service_opportunity(status);
CREATE INDEX IF NOT EXISTS idx_m30_service_opportunity_owner ON aura.m30_service_opportunity(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_service_opportunity_updated_at ON aura.m30_service_opportunity;
CREATE TRIGGER trg_m30_service_opportunity_updated_at BEFORE UPDATE ON aura.m30_service_opportunity FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_service_defect (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'ServiceDefect',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_service_defect_tenant ON aura.m30_service_defect(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_defect_patient ON aura.m30_service_defect(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_defect_visit ON aura.m30_service_defect(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_service_defect_status ON aura.m30_service_defect(status);
CREATE INDEX IF NOT EXISTS idx_m30_service_defect_owner ON aura.m30_service_defect(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_service_defect_updated_at ON aura.m30_service_defect;
CREATE TRIGGER trg_m30_service_defect_updated_at BEFORE UPDATE ON aura.m30_service_defect FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m30_playbook_test_fixture (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M30',
  object_type TEXT NOT NULL DEFAULT 'PlaybookTestFixture',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_test_fixture_tenant ON aura.m30_playbook_test_fixture(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_test_fixture_patient ON aura.m30_playbook_test_fixture(patient_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_test_fixture_visit ON aura.m30_playbook_test_fixture(visit_id);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_test_fixture_status ON aura.m30_playbook_test_fixture(status);
CREATE INDEX IF NOT EXISTS idx_m30_playbook_test_fixture_owner ON aura.m30_playbook_test_fixture(owner_user_id);
DROP TRIGGER IF EXISTS trg_m30_playbook_test_fixture_updated_at ON aura.m30_playbook_test_fixture;
CREATE TRIGGER trg_m30_playbook_test_fixture_updated_at BEFORE UPDATE ON aura.m30_playbook_test_fixture FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_pack (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyPack',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_tenant ON aura.m31_specialty_pack(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_patient ON aura.m31_specialty_pack(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_visit ON aura.m31_specialty_pack(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_status ON aura.m31_specialty_pack(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_owner ON aura.m31_specialty_pack(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_pack_updated_at ON aura.m31_specialty_pack;
CREATE TRIGGER trg_m31_specialty_pack_updated_at BEFORE UPDATE ON aura.m31_specialty_pack FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_workflow (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyWorkflow',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_workflow_tenant ON aura.m31_specialty_workflow(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_workflow_patient ON aura.m31_specialty_workflow(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_workflow_visit ON aura.m31_specialty_workflow(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_workflow_status ON aura.m31_specialty_workflow(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_workflow_owner ON aura.m31_specialty_workflow(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_workflow_updated_at ON aura.m31_specialty_workflow;
CREATE TRIGGER trg_m31_specialty_workflow_updated_at BEFORE UPDATE ON aura.m31_specialty_workflow FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_rule_bundle (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyRuleBundle',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_rule_bundle_tenant ON aura.m31_specialty_rule_bundle(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_rule_bundle_patient ON aura.m31_specialty_rule_bundle(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_rule_bundle_visit ON aura.m31_specialty_rule_bundle(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_rule_bundle_status ON aura.m31_specialty_rule_bundle(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_rule_bundle_owner ON aura.m31_specialty_rule_bundle(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_rule_bundle_updated_at ON aura.m31_specialty_rule_bundle;
CREATE TRIGGER trg_m31_specialty_rule_bundle_updated_at BEFORE UPDATE ON aura.m31_specialty_rule_bundle FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_fixture (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyFixture',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_fixture_tenant ON aura.m31_specialty_fixture(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_fixture_patient ON aura.m31_specialty_fixture(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_fixture_visit ON aura.m31_specialty_fixture(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_fixture_status ON aura.m31_specialty_fixture(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_fixture_owner ON aura.m31_specialty_fixture(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_fixture_updated_at ON aura.m31_specialty_fixture;
CREATE TRIGGER trg_m31_specialty_fixture_updated_at BEFORE UPDATE ON aura.m31_specialty_fixture FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_pack_version (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyPackVersion',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_version_tenant ON aura.m31_specialty_pack_version(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_version_patient ON aura.m31_specialty_pack_version(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_version_visit ON aura.m31_specialty_pack_version(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_version_status ON aura.m31_specialty_pack_version(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_pack_version_owner ON aura.m31_specialty_pack_version(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_pack_version_updated_at ON aura.m31_specialty_pack_version;
CREATE TRIGGER trg_m31_specialty_pack_version_updated_at BEFORE UPDATE ON aura.m31_specialty_pack_version FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_configuration (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyConfiguration',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_configuration_tenant ON aura.m31_specialty_configuration(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_configuration_patient ON aura.m31_specialty_configuration(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_configuration_visit ON aura.m31_specialty_configuration(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_configuration_status ON aura.m31_specialty_configuration(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_configuration_owner ON aura.m31_specialty_configuration(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_configuration_updated_at ON aura.m31_specialty_configuration;
CREATE TRIGGER trg_m31_specialty_configuration_updated_at BEFORE UPDATE ON aura.m31_specialty_configuration FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m31_specialty_deployment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M31',
  object_type TEXT NOT NULL DEFAULT 'SpecialtyDeployment',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_deployment_tenant ON aura.m31_specialty_deployment(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_deployment_patient ON aura.m31_specialty_deployment(patient_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_deployment_visit ON aura.m31_specialty_deployment(visit_id);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_deployment_status ON aura.m31_specialty_deployment(status);
CREATE INDEX IF NOT EXISTS idx_m31_specialty_deployment_owner ON aura.m31_specialty_deployment(owner_user_id);
DROP TRIGGER IF EXISTS trg_m31_specialty_deployment_updated_at ON aura.m31_specialty_deployment;
CREATE TRIGGER trg_m31_specialty_deployment_updated_at BEFORE UPDATE ON aura.m31_specialty_deployment FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_supervision_relationship (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'SupervisionRelationship',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_supervision_relationship_tenant ON aura.m32_supervision_relationship(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_supervision_relationship_patient ON aura.m32_supervision_relationship(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_supervision_relationship_visit ON aura.m32_supervision_relationship(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_supervision_relationship_status ON aura.m32_supervision_relationship(status);
CREATE INDEX IF NOT EXISTS idx_m32_supervision_relationship_owner ON aura.m32_supervision_relationship(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_supervision_relationship_updated_at ON aura.m32_supervision_relationship;
CREATE TRIGGER trg_m32_supervision_relationship_updated_at BEFORE UPDATE ON aura.m32_supervision_relationship FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_chart_review_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'ChartReviewQueue',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_queue_tenant ON aura.m32_chart_review_queue(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_queue_patient ON aura.m32_chart_review_queue(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_queue_visit ON aura.m32_chart_review_queue(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_queue_status ON aura.m32_chart_review_queue(status);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_queue_owner ON aura.m32_chart_review_queue(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_chart_review_queue_updated_at ON aura.m32_chart_review_queue;
CREATE TRIGGER trg_m32_chart_review_queue_updated_at BEFORE UPDATE ON aura.m32_chart_review_queue FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_chart_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'ChartReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_tenant ON aura.m32_chart_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_patient ON aura.m32_chart_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_visit ON aura.m32_chart_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_status ON aura.m32_chart_review(status);
CREATE INDEX IF NOT EXISTS idx_m32_chart_review_owner ON aura.m32_chart_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_chart_review_updated_at ON aura.m32_chart_review;
CREATE TRIGGER trg_m32_chart_review_updated_at BEFORE UPDATE ON aura.m32_chart_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_credential_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'CredentialRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_credential_record_tenant ON aura.m32_credential_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_credential_record_patient ON aura.m32_credential_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_credential_record_visit ON aura.m32_credential_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_credential_record_status ON aura.m32_credential_record(status);
CREATE INDEX IF NOT EXISTS idx_m32_credential_record_owner ON aura.m32_credential_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_credential_record_updated_at ON aura.m32_credential_record;
CREATE TRIGGER trg_m32_credential_record_updated_at BEFORE UPDATE ON aura.m32_credential_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_collaboration_agreement (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'CollaborationAgreement',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_collaboration_agreement_tenant ON aura.m32_collaboration_agreement(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_collaboration_agreement_patient ON aura.m32_collaboration_agreement(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_collaboration_agreement_visit ON aura.m32_collaboration_agreement(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_collaboration_agreement_status ON aura.m32_collaboration_agreement(status);
CREATE INDEX IF NOT EXISTS idx_m32_collaboration_agreement_owner ON aura.m32_collaboration_agreement(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_collaboration_agreement_updated_at ON aura.m32_collaboration_agreement;
CREATE TRIGGER trg_m32_collaboration_agreement_updated_at BEFORE UPDATE ON aura.m32_collaboration_agreement FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_medical_director_review (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'MedicalDirectorReview',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_medical_director_review_tenant ON aura.m32_medical_director_review(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_medical_director_review_patient ON aura.m32_medical_director_review(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_medical_director_review_visit ON aura.m32_medical_director_review(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_medical_director_review_status ON aura.m32_medical_director_review(status);
CREATE INDEX IF NOT EXISTS idx_m32_medical_director_review_owner ON aura.m32_medical_director_review(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_medical_director_review_updated_at ON aura.m32_medical_director_review;
CREATE TRIGGER trg_m32_medical_director_review_updated_at BEFORE UPDATE ON aura.m32_medical_director_review FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m32_scope_policy (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M32',
  object_type TEXT NOT NULL DEFAULT 'ScopePolicy',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m32_scope_policy_tenant ON aura.m32_scope_policy(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m32_scope_policy_patient ON aura.m32_scope_policy(patient_id);
CREATE INDEX IF NOT EXISTS idx_m32_scope_policy_visit ON aura.m32_scope_policy(visit_id);
CREATE INDEX IF NOT EXISTS idx_m32_scope_policy_status ON aura.m32_scope_policy(status);
CREATE INDEX IF NOT EXISTS idx_m32_scope_policy_owner ON aura.m32_scope_policy(owner_user_id);
DROP TRIGGER IF EXISTS trg_m32_scope_policy_updated_at ON aura.m32_scope_policy;
CREATE TRIGGER trg_m32_scope_policy_updated_at BEFORE UPDATE ON aura.m32_scope_policy FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_value_based_contract (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'ValueBasedContract',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_value_based_contract_tenant ON aura.m33_value_based_contract(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_value_based_contract_patient ON aura.m33_value_based_contract(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_value_based_contract_visit ON aura.m33_value_based_contract(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_value_based_contract_status ON aura.m33_value_based_contract(status);
CREATE INDEX IF NOT EXISTS idx_m33_value_based_contract_owner ON aura.m33_value_based_contract(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_value_based_contract_updated_at ON aura.m33_value_based_contract;
CREATE TRIGGER trg_m33_value_based_contract_updated_at BEFORE UPDATE ON aura.m33_value_based_contract FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_attribution_record (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'AttributionRecord',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_attribution_record_tenant ON aura.m33_attribution_record(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_attribution_record_patient ON aura.m33_attribution_record(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_attribution_record_visit ON aura.m33_attribution_record(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_attribution_record_status ON aura.m33_attribution_record(status);
CREATE INDEX IF NOT EXISTS idx_m33_attribution_record_owner ON aura.m33_attribution_record(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_attribution_record_updated_at ON aura.m33_attribution_record;
CREATE TRIGGER trg_m33_attribution_record_updated_at BEFORE UPDATE ON aura.m33_attribution_record FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_payer_gap_file (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'PayerGapFile',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_payer_gap_file_tenant ON aura.m33_payer_gap_file(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_gap_file_patient ON aura.m33_payer_gap_file(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_gap_file_visit ON aura.m33_payer_gap_file(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_gap_file_status ON aura.m33_payer_gap_file(status);
CREATE INDEX IF NOT EXISTS idx_m33_payer_gap_file_owner ON aura.m33_payer_gap_file(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_payer_gap_file_updated_at ON aura.m33_payer_gap_file;
CREATE TRIGGER trg_m33_payer_gap_file_updated_at BEFORE UPDATE ON aura.m33_payer_gap_file FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_contract_measure (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'ContractMeasure',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_contract_measure_tenant ON aura.m33_contract_measure(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_contract_measure_patient ON aura.m33_contract_measure(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_contract_measure_visit ON aura.m33_contract_measure(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_contract_measure_status ON aura.m33_contract_measure(status);
CREATE INDEX IF NOT EXISTS idx_m33_contract_measure_owner ON aura.m33_contract_measure(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_contract_measure_updated_at ON aura.m33_contract_measure;
CREATE TRIGGER trg_m33_contract_measure_updated_at BEFORE UPDATE ON aura.m33_contract_measure FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_risk_evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'RiskEvidence',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_risk_evidence_tenant ON aura.m33_risk_evidence(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_risk_evidence_patient ON aura.m33_risk_evidence(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_risk_evidence_visit ON aura.m33_risk_evidence(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_risk_evidence_status ON aura.m33_risk_evidence(status);
CREATE INDEX IF NOT EXISTS idx_m33_risk_evidence_owner ON aura.m33_risk_evidence(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_risk_evidence_updated_at ON aura.m33_risk_evidence;
CREATE TRIGGER trg_m33_risk_evidence_updated_at BEFORE UPDATE ON aura.m33_risk_evidence FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_performance_snapshot (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'PerformanceSnapshot',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_performance_snapshot_tenant ON aura.m33_performance_snapshot(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_performance_snapshot_patient ON aura.m33_performance_snapshot(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_performance_snapshot_visit ON aura.m33_performance_snapshot(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_performance_snapshot_status ON aura.m33_performance_snapshot(status);
CREATE INDEX IF NOT EXISTS idx_m33_performance_snapshot_owner ON aura.m33_performance_snapshot(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_performance_snapshot_updated_at ON aura.m33_performance_snapshot;
CREATE TRIGGER trg_m33_performance_snapshot_updated_at BEFORE UPDATE ON aura.m33_performance_snapshot FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m33_payer_export (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M33',
  object_type TEXT NOT NULL DEFAULT 'PayerExport',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m33_payer_export_tenant ON aura.m33_payer_export(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_export_patient ON aura.m33_payer_export(patient_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_export_visit ON aura.m33_payer_export(visit_id);
CREATE INDEX IF NOT EXISTS idx_m33_payer_export_status ON aura.m33_payer_export(status);
CREATE INDEX IF NOT EXISTS idx_m33_payer_export_owner ON aura.m33_payer_export(owner_user_id);
DROP TRIGGER IF EXISTS trg_m33_payer_export_updated_at ON aura.m33_payer_export;
CREATE TRIGGER trg_m33_payer_export_updated_at BEFORE UPDATE ON aura.m33_payer_export FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_developer_sandbox (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'DeveloperSandbox',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_developer_sandbox_tenant ON aura.m34_developer_sandbox(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_developer_sandbox_patient ON aura.m34_developer_sandbox(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_developer_sandbox_visit ON aura.m34_developer_sandbox(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_developer_sandbox_status ON aura.m34_developer_sandbox(status);
CREATE INDEX IF NOT EXISTS idx_m34_developer_sandbox_owner ON aura.m34_developer_sandbox(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_developer_sandbox_updated_at ON aura.m34_developer_sandbox;
CREATE TRIGGER trg_m34_developer_sandbox_updated_at BEFORE UPDATE ON aura.m34_developer_sandbox FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_fixture_patient (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'FixturePatient',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_fixture_patient_tenant ON aura.m34_fixture_patient(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_fixture_patient_patient ON aura.m34_fixture_patient(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_fixture_patient_visit ON aura.m34_fixture_patient(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_fixture_patient_status ON aura.m34_fixture_patient(status);
CREATE INDEX IF NOT EXISTS idx_m34_fixture_patient_owner ON aura.m34_fixture_patient(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_fixture_patient_updated_at ON aura.m34_fixture_patient;
CREATE TRIGGER trg_m34_fixture_patient_updated_at BEFORE UPDATE ON aura.m34_fixture_patient FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_schema_registry_entry (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'SchemaRegistryEntry',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_schema_registry_entry_tenant ON aura.m34_schema_registry_entry(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_schema_registry_entry_patient ON aura.m34_schema_registry_entry(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_schema_registry_entry_visit ON aura.m34_schema_registry_entry(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_schema_registry_entry_status ON aura.m34_schema_registry_entry(status);
CREATE INDEX IF NOT EXISTS idx_m34_schema_registry_entry_owner ON aura.m34_schema_registry_entry(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_schema_registry_entry_updated_at ON aura.m34_schema_registry_entry;
CREATE TRIGGER trg_m34_schema_registry_entry_updated_at BEFORE UPDATE ON aura.m34_schema_registry_entry FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_contract_artifact (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'ContractArtifact',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_contract_artifact_tenant ON aura.m34_contract_artifact(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_contract_artifact_patient ON aura.m34_contract_artifact(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_contract_artifact_visit ON aura.m34_contract_artifact(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_contract_artifact_status ON aura.m34_contract_artifact(status);
CREATE INDEX IF NOT EXISTS idx_m34_contract_artifact_owner ON aura.m34_contract_artifact(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_contract_artifact_updated_at ON aura.m34_contract_artifact;
CREATE TRIGGER trg_m34_contract_artifact_updated_at BEFORE UPDATE ON aura.m34_contract_artifact FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_sdk_build (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'SdkBuild',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_sdk_build_tenant ON aura.m34_sdk_build(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_sdk_build_patient ON aura.m34_sdk_build(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_sdk_build_visit ON aura.m34_sdk_build(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_sdk_build_status ON aura.m34_sdk_build(status);
CREATE INDEX IF NOT EXISTS idx_m34_sdk_build_owner ON aura.m34_sdk_build(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_sdk_build_updated_at ON aura.m34_sdk_build;
CREATE TRIGGER trg_m34_sdk_build_updated_at BEFORE UPDATE ON aura.m34_sdk_build FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_event_replay_job (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'EventReplayJob',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_event_replay_job_tenant ON aura.m34_event_replay_job(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_event_replay_job_patient ON aura.m34_event_replay_job(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_event_replay_job_visit ON aura.m34_event_replay_job(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_event_replay_job_status ON aura.m34_event_replay_job(status);
CREATE INDEX IF NOT EXISTS idx_m34_event_replay_job_owner ON aura.m34_event_replay_job(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_event_replay_job_updated_at ON aura.m34_event_replay_job;
CREATE TRIGGER trg_m34_event_replay_job_updated_at BEFORE UPDATE ON aura.m34_event_replay_job FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m34_codex_task_run (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M34',
  object_type TEXT NOT NULL DEFAULT 'CodexTaskRun',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m34_codex_task_run_tenant ON aura.m34_codex_task_run(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m34_codex_task_run_patient ON aura.m34_codex_task_run(patient_id);
CREATE INDEX IF NOT EXISTS idx_m34_codex_task_run_visit ON aura.m34_codex_task_run(visit_id);
CREATE INDEX IF NOT EXISTS idx_m34_codex_task_run_status ON aura.m34_codex_task_run(status);
CREATE INDEX IF NOT EXISTS idx_m34_codex_task_run_owner ON aura.m34_codex_task_run(owner_user_id);
DROP TRIGGER IF EXISTS trg_m34_codex_task_run_updated_at ON aura.m34_codex_task_run;
CREATE TRIGGER trg_m34_codex_task_run_updated_at BEFORE UPDATE ON aura.m34_codex_task_run FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_security_incident (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'SecurityIncident',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_security_incident_tenant ON aura.m35_security_incident(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_security_incident_patient ON aura.m35_security_incident(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_security_incident_visit ON aura.m35_security_incident(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_security_incident_status ON aura.m35_security_incident(status);
CREATE INDEX IF NOT EXISTS idx_m35_security_incident_owner ON aura.m35_security_incident(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_security_incident_updated_at ON aura.m35_security_incident;
CREATE TRIGGER trg_m35_security_incident_updated_at BEFORE UPDATE ON aura.m35_security_incident FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_downtime_event (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'DowntimeEvent',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_downtime_event_tenant ON aura.m35_downtime_event(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_downtime_event_patient ON aura.m35_downtime_event(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_downtime_event_visit ON aura.m35_downtime_event(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_downtime_event_status ON aura.m35_downtime_event(status);
CREATE INDEX IF NOT EXISTS idx_m35_downtime_event_owner ON aura.m35_downtime_event(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_downtime_event_updated_at ON aura.m35_downtime_event;
CREATE TRIGGER trg_m35_downtime_event_updated_at BEFORE UPDATE ON aura.m35_downtime_event FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_backup_job (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'BackupJob',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_backup_job_tenant ON aura.m35_backup_job(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_backup_job_patient ON aura.m35_backup_job(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_backup_job_visit ON aura.m35_backup_job(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_backup_job_status ON aura.m35_backup_job(status);
CREATE INDEX IF NOT EXISTS idx_m35_backup_job_owner ON aura.m35_backup_job(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_backup_job_updated_at ON aura.m35_backup_job;
CREATE TRIGGER trg_m35_backup_job_updated_at BEFORE UPDATE ON aura.m35_backup_job FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_restore_test (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'RestoreTest',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_restore_test_tenant ON aura.m35_restore_test(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_restore_test_patient ON aura.m35_restore_test(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_restore_test_visit ON aura.m35_restore_test(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_restore_test_status ON aura.m35_restore_test(status);
CREATE INDEX IF NOT EXISTS idx_m35_restore_test_owner ON aura.m35_restore_test(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_restore_test_updated_at ON aura.m35_restore_test;
CREATE TRIGGER trg_m35_restore_test_updated_at BEFORE UPDATE ON aura.m35_restore_test FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_vulnerability_finding (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'VulnerabilityFinding',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_vulnerability_finding_tenant ON aura.m35_vulnerability_finding(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_vulnerability_finding_patient ON aura.m35_vulnerability_finding(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_vulnerability_finding_visit ON aura.m35_vulnerability_finding(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_vulnerability_finding_status ON aura.m35_vulnerability_finding(status);
CREATE INDEX IF NOT EXISTS idx_m35_vulnerability_finding_owner ON aura.m35_vulnerability_finding(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_vulnerability_finding_updated_at ON aura.m35_vulnerability_finding;
CREATE TRIGGER trg_m35_vulnerability_finding_updated_at BEFORE UPDATE ON aura.m35_vulnerability_finding FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_secret_rotation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'SecretRotation',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_secret_rotation_tenant ON aura.m35_secret_rotation(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_secret_rotation_patient ON aura.m35_secret_rotation(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_secret_rotation_visit ON aura.m35_secret_rotation(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_secret_rotation_status ON aura.m35_secret_rotation(status);
CREATE INDEX IF NOT EXISTS idx_m35_secret_rotation_owner ON aura.m35_secret_rotation(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_secret_rotation_updated_at ON aura.m35_secret_rotation;
CREATE TRIGGER trg_m35_secret_rotation_updated_at BEFORE UPDATE ON aura.m35_secret_rotation FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

CREATE TABLE IF NOT EXISTS aura.m35_audit_export (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES aura.tenant(id),
  site_id UUID REFERENCES aura.site(id),
  patient_id UUID REFERENCES aura.patient(id),
  appointment_id UUID REFERENCES aura.appointment(id),
  visit_id UUID REFERENCES aura.visit(id),
  module_code TEXT NOT NULL DEFAULT 'M35',
  object_type TEXT NOT NULL DEFAULT 'AuditExport',
  status TEXT NOT NULL DEFAULT 'draft',
  state TEXT,
  owner_user_id UUID REFERENCES aura.user_account(id),
  priority TEXT NOT NULL DEFAULT 'normal',
  due_at TIMESTAMPTZ,
  source_system TEXT,
  source_record_id TEXT,
  source_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  confidence_score NUMERIC(5,2) CHECK (confidence_score IS NULL OR (confidence_score >= 0 AND confidence_score <= 100)),
  human_review_status TEXT,
  reviewed_by UUID REFERENCES aura.user_account(id),
  reviewed_at TIMESTAMPTZ,
  ai_generated BOOLEAN NOT NULL DEFAULT false,
  writeback_status TEXT,
  sensitivity_classification TEXT NOT NULL DEFAULT 'operational',
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES aura.user_account(id),
  updated_by UUID REFERENCES aura.user_account(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  row_version BIGINT NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_m35_audit_export_tenant ON aura.m35_audit_export(tenant_id);
CREATE INDEX IF NOT EXISTS idx_m35_audit_export_patient ON aura.m35_audit_export(patient_id);
CREATE INDEX IF NOT EXISTS idx_m35_audit_export_visit ON aura.m35_audit_export(visit_id);
CREATE INDEX IF NOT EXISTS idx_m35_audit_export_status ON aura.m35_audit_export(status);
CREATE INDEX IF NOT EXISTS idx_m35_audit_export_owner ON aura.m35_audit_export(owner_user_id);
DROP TRIGGER IF EXISTS trg_m35_audit_export_updated_at ON aura.m35_audit_export;
CREATE TRIGGER trg_m35_audit_export_updated_at BEFORE UPDATE ON aura.m35_audit_export FOR EACH ROW EXECUTE FUNCTION aura.set_updated_at();

-- Human approval boundary: clinical, billing, charge, diagnosis, order, medical-necessity, and high-impact financial outcomes require authorized human approval workflows.