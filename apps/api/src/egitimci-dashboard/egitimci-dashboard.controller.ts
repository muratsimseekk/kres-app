import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Request,
  UseGuards,
} from '@nestjs/common';
import { EgitimciDashboardService } from './egitimci-dashboard.service';
import { CreateRaporDto } from './dto/create-rapor.dto';

// Bu controller'ı geliştirirken JWT ve Role Guard'ları ekleyebilirsiniz
// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles('EGITIMCI')
@Controller('egitimci/dashboard')
export class EgitimciDashboardController {
  constructor(
    private readonly egitimciDashboardService: EgitimciDashboardService,
  ) {}

  /**
   * Eğitimcinin genel istatistiklerini getirir
   * GET /egitimci/dashboard/summary/:egitimciId
   */
  @Get('summary/:egitimciId')
  async getSummary(@Param('egitimciId') egitimciId: string) {
    return await this.egitimciDashboardService.getSummary(egitimciId);
  }

  /**
   * Eğitimcinin sınıflarını getirir
   * GET /egitimci/dashboard/classes/:egitimciId
   */
  @Get('classes/:egitimciId')
  async getClasses(@Param('egitimciId') egitimciId: string) {
    return await this.egitimciDashboardService.getClasses(egitimciId);
  }

  /**
   * Eğitimcinin tüm öğrencilerini getirir
   * GET /egitimci/dashboard/students/:egitimciId
   */
  @Get('students/:egitimciId')
  async getStudents(@Param('egitimciId') egitimciId: string) {
    return await this.egitimciDashboardService.getStudents(egitimciId);
  }

  /**
   * Belirli bir sınıfın öğrencilerini getirir
   * GET /egitimci/dashboard/classes/:egitimciId/:sinifId/students
   */
  @Get('classes/:egitimciId/:sinifId/students')
  async getClassStudents(
    @Param('egitimciId') egitimciId: string,
    @Param('sinifId') sinifId: string,
  ) {
    return await this.egitimciDashboardService.getClassStudents(
      egitimciId,
      sinifId,
    );
  }

  /**
   * Yeni rapor oluşturur
   * POST /egitimci/dashboard/report/:egitimciId
   */
  @Post('report/:egitimciId')
  async createReport(
    @Param('egitimciId') egitimciId: string,
    @Body() createRaporDto: CreateRaporDto,
  ) {
    return await this.egitimciDashboardService.createReport(
      egitimciId,
      createRaporDto,
    );
  }
}

