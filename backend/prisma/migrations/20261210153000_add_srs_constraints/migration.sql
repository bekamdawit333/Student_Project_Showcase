
-- BR-05: Tag names must be lowercase and between 2 and 20 characters.
ALTER TABLE "tags"
ADD CONSTRAINT "tags_name_format_check"
CHECK (
    char_length("name") BETWEEN 2 AND 20
    AND "name" = lower("name")
);

-- BR-08: Rejected and unpublished decisions require a reason
-- containing at least 10 characters.
ALTER TABLE "review_decisions"
ADD CONSTRAINT "review_decisions_reason_check"
CHECK (
    "decision" = 'APPROVED'
    OR (
        "reason" IS NOT NULL
        AND char_length(btrim("reason")) >= 10
    )
);

-- Project tags: no project may have more than five tags.
-- The advisory lock prevents concurrent inserts from exceeding the limit.
CREATE OR REPLACE FUNCTION enforce_project_tag_limit()
RETURNS TRIGGER AS $$
DECLARE
    tag_count INTEGER;
BEGIN
    IF TG_OP = 'UPDATE' AND NEW.project_id = OLD.project_id THEN
        RETURN NEW;
    END IF;

    PERFORM pg_advisory_xact_lock(NEW.project_id::BIGINT);

    SELECT COUNT(*)
    INTO tag_count
    FROM "project_tags"
    WHERE "project_id" = NEW.project_id;

    IF tag_count >= 5 THEN
        RAISE EXCEPTION 'A project cannot have more than five tags'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER "project_tags_max_five_trigger"
BEFORE INSERT OR UPDATE OF "project_id"
ON "project_tags"
FOR EACH ROW
EXECUTE FUNCTION enforce_project_tag_limit();
