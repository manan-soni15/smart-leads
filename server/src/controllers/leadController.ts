import { Request, Response } from "express";
import Lead from "../models/Lead";

export const createLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.create(req.body);

    res.status(201).json(lead);
  } catch {
    res.status(500).json({
      message: "Failed to create lead",
    });
  }
};

export const getLeads = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      search,
      status,
      source,
      sort,
      page = "1",
    } = req.query;

    const query: any = {};

    if (status) {
      query.status = status;
    }

    if (source) {
      query.source = source;
    }

    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const limit = 10;
    const currentPage = Number(page);
    const skip =
      (currentPage - 1) * limit;

    const sortOption: 1 | -1 =
  sort === "oldest" ? 1 : -1;

    const total =
      await Lead.countDocuments(query);

    const leads = await Lead.find(query)
      .sort({ createdAt: sortOption })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      leads,
      pagination: {
        currentPage,
        totalPages: Math.ceil(total / limit),
        totalRecords: total,
      },
    });
  } catch {
    res.status(500).json({
      message: "Failed to fetch leads",
    });
  }
};

export const getLeadById = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.findById(
      req.params.id
    );

    if (!lead) {
      return res
        .status(404)
        .json({ message: "Lead not found" });
    }

    res.status(200).json(lead);
  } catch {
    res.status(500).json({
      message: "Failed to fetch lead",
    });
  }
};

export const updateLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(lead);
  } catch {
    res.status(500).json({
      message: "Failed to update lead",
    });
  }
};

export const deleteLead = async (
  req: Request,
  res: Response
) => {
  try {
    await Lead.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Lead deleted",
    });
  } catch {
    res.status(500).json({
      message: "Failed to delete lead",
    });
  }
};