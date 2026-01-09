// src/controllers/jobController.js
import JobRole from "../models/JobRole.js";

// create job role (local DB)
export const createJobRole = async (req, res) => {
  try {
    const { title, company, description, requiredSkills, salaryRange } =
      req.body;
    const job = await JobRole.create({
      title,
      company,
      description,
      requiredSkills,
      salaryRange,
    });
    res.status(201).json(job);
  } catch (err) {
    console.error("createJobRole error:", err);
    res.status(500).json({ message: err.message });
  }
};

// list all local job roles  (for matching)
export const getJobRoles = async (req, res) => {
  try {
    const jobs = await JobRole.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error("getJobRoles error:", err);
    res.status(500).json({ message: err.message });
  }
};

// LIVE jobs via RapidAPI JSearch
export const getLiveJobs = async (req, res) => {
  try {
    const query = req.query.q || "software engineer";
    const location = req.query.location || "India";

    const url = new URL("https://jsearch.p.rapidapi.com/search");
    url.searchParams.set("query", `${query} in ${location}`);
    url.searchParams.set("page", "1");
    url.searchParams.set("num_pages", "1");

    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": process.env.c5c6152139msh8dc1eff11f0e696p115f1ejsne523cbda2426
,
        "X-RapidAPI-Host": process.env.RAPIDAPI_JSEARCH_HOST,
      },
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error("RapidAPI error:", text);
      return res
        .status(500)
        .json({ message: "Failed to fetch live jobs from API" });
    }

    const data = await resp.json();
    const jobs = (data.data || []).map((j) => ({
      id: j.job_id,
      title: j.job_title,
      company: j.employer_name,
      location: j.job_city
        ? `${j.job_city}, ${j.job_country}`
        : j.job_country || "",
      url: j.job_apply_link || j.job_google_link,
      description: j.job_description,
      salary: j.job_salary_currency
        ? `${j.job_salary_currency} ${j.job_min_salary || ""} - ${
            j.job_max_salary || ""
          }`
        : "",
      type: j.job_employment_type,
      postedAt: j.job_posted_at_datetime_utc,
      logo: j.employer_logo,
    }));

    res.json(jobs);
  } catch (err) {
    console.error("getLiveJobs error:", err);
    res.status(500).json({ message: "Error while fetching live jobs" });
  }
};
