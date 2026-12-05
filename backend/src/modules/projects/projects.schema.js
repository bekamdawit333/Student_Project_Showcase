const LIMITS = {
  title: 120,
  summary: 300,
  description: 5000,
  courseOrClub: 100,
  links: 5,
  linkLength: 500,
};

function fail(field, message) {
  const error = new Error(message);
  error.status = 422;
  error.code = "VALIDATION_ERROR";
  error.field = field;
  throw error;
}

function cleanText(value, field, max, required = true) {
  if (value === undefined || value === null || value.trim?.() === "") {
    if (required) fail(field, `${field} is required.`);
    return null;
  }

  if (typeof value !== "string") {
    fail(field, `${field} must be text.`);
  }

  const result = value.trim();

  if (result.length > max) {
    fail(field, `${field} must not exceed ${max} characters.`);
  }

  return result;
}

function cleanTags(tags = []) {
  if (!Array.isArray(tags)) fail("tags", "Tags must be an array.");
  if (tags.length > 5) fail("tags", "Maximum 5 tags allowed.");

  const result = tags.map(tag => {
    if (typeof tag !== "string") fail("tags", "Each tag must be text.");

    const value = tag.trim();

    if (!/^[a-z0-9-]{2,20}$/.test(value)) {
      fail("tags", "Tags must contain 2-20 lowercase letters, numbers or hyphens.");
    }

    return value;
  });

  if (new Set(result).size !== result.length) {
    fail("tags", "Duplicate tags are not allowed.");
  }

  return result;
}

function cleanLinks(links = []) {
  if (!Array.isArray(links)) fail("links", "Links must be an array.");
  if (links.length > LIMITS.links) fail("links", "Maximum 5 links allowed.");

  return links.map(link => {
    if (typeof link !== "string" || link.length > LIMITS.linkLength) {
      fail("links", "Invalid link.");
    }

    let url;

    try {
      url = new URL(link.trim());
    } catch {
      fail("links", "Invalid URL.");
    }

    if (!["http:", "https:"].includes(url.protocol)) {
      fail("links", "Only HTTP and HTTPS links are allowed.");
    }

    return url.toString();
  });
}

export function validateProject(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    fail("body", "A valid JSON body is required.");
  }

  const data = {};

  if (!partial || body.title !== undefined) {
    data.title = cleanText(body.title, "title", LIMITS.title);
  }

  if (!partial || body.summary !== undefined) {
    data.summary = cleanText(body.summary, "summary", LIMITS.summary);
  }

  if (!partial || body.description !== undefined) {
    data.description = cleanText(body.description, "description", LIMITS.description);
  }

  if (!partial || body.courseOrClub !== undefined) {
    data.courseOrClub = cleanText(
      body.courseOrClub,
      "courseOrClub",
      LIMITS.courseOrClub,
      false
    );
  }

  if (body.tags !== undefined) {
    data.tags = cleanTags(body.tags);
  } else if (!partial) {
    data.tags = [];
  }

  if (body.links !== undefined) {
    data.links = cleanLinks(body.links);
  } else if (!partial) {
    data.links = [];
  }

  return data;
}

export function validateReason(value) {
  if (typeof value !== "string" || value.trim().length < 10) {
    fail("reason", "Reason must be at least 10 characters.");
  }

  return value.trim();
}

export function parseProjectId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    fail("id", "Invalid project ID.");
  }

  return id;
}