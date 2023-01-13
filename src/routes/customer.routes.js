import express from "express";
import { getAllCustomerHandler } from "../controllers/customer.controller.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();

router.get("/", getAllCustomerHandler);

export { router as CustomerRoute };
