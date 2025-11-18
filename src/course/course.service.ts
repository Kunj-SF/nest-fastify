import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course } from './schemas/course.schema';

@Injectable()
export class CourseService {
  constructor(@InjectModel(Course.name) private courseModel: Model<Course>) {}
  async create(createCourseDto: CreateCourseDto) {
    try {
      const result = await this.courseModel.create({
        name: createCourseDto.name,
        description: createCourseDto.description,
        level: createCourseDto.level,
        price: createCourseDto.price,
      });
      return result;
    } catch (error) {
      return { message: 'Error creating course', error };
    }
  }

  async findAll() {
    try {
      return await this.courseModel.find().exec();
    } catch (error) {
      return { message: 'Error fetching courses', error };
    }
  }

  async findOne(id: string) {
    try {
      return await this.courseModel.findById({ _id: id }).exec();
    } catch (error) {
      return { message: 'Error fetching course', error };
    }
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    try {
      return await this.courseModel
        .findByIdAndUpdate({ _id: id }, updateCourseDto, { new: true })
        .exec();
    } catch (error) {
      return { message: 'Error updating course', error };
    }
  }

  async remove(id: string) {
    try {
      return await this.courseModel.findByIdAndDelete({ _id: id }).exec();
    } catch (error) {
      return { message: 'Error removing course', error };
    }
  }
}
