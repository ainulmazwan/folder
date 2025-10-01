/* 
    setup the API route for user sign up
    POST /api/auth/signup
*/
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    // 1. get name, email, password from the request body
    const body = await request.json();
    const { name, email, password } = body;

    // 2. do error check
    if (!name || !email || !password) {
      return NextResponse.json(
        {
          error: "Please provide all the required fields",
        },
        {
          status: 400,
        }
      );
    }

    // 3. make sure email wasn't already exists
    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          error: "Email already in use. Please use a different email",
        },
        {
          status: 400,
        }
      );
    }

    // 4. create the user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: bcrypt.hashSync(password, 10),
      },
    });

    // 5. generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        userEmail: user.email,
      },
      process.env.JWT_SECRET || "nosecret",
      { expiresIn: 60 * 60 * 8 }
    );

    // 6. store JWT token as cookies

    // 7. return the user data
    return NextResponse.json(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        token: token,
      },
      {
        status: 200,
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 400,
      }
    );
  }
}
