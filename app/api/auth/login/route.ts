/* 
    setup the API route for user login
    POST /api/auth/login
*/
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    // 1. get email, password from the request body
    const body = await request.json();
    const { email, password } = body;

    // 2. do error check
    if (!email || !password) {
      return NextResponse.json(
        {
          error: "Please provide all the required fields",
        },
        {
          status: 400,
        }
      );
    }

    // 3. make sure user exists
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          error: "Invalid email or password",
        },
        {
          status: 400,
        }
      );
    }

    // 4. validate password
    if (!bcrypt.compareSync(password, user.password)) {
      return NextResponse.json(
        {
          error: "Invalid email or password",
        },
        {
          status: 400,
        }
      );
    }

    // 5. generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        userEmail: user.email,
      },
      process.env.JWT_SECRET || "nosecret", // secret
      { expiresIn: 60 * 60 * 8 } // expires after 8 hours)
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
