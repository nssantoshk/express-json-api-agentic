# Agent Development Guide

## Rules:
- Use Express + TypeScript
- Follow REST principles
- Use modular structure:
  - routes
  - controllers
  - services

## Validation:
- Validate all inputs before processing
- Return proper HTTP codes

## Error Handling:
- Use JSON format:
  { "message": "error description" }

## Persistence:
- Use db.json file
- Use fs module for read/write

## Goal:
Build full CRUD API for Person entity
