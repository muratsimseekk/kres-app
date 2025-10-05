import { Controller, Get, Param } from '@nestjs/common';
import { VeliDashboardService } from './veli-dashboard.service';

// Bu controller'ı geliştirirken JWT ve Role Guard'ları ekleyebilirsiniz
// @UseGuards(JwtAuthGuard, RolesGuard)
// @Roles('VELI')
@Controller('veli/dashboard')
export class VeliDashboardController {
  constructor(private readonly veliDashboardService: VeliDashboardService) {}

  /**
   * Velinin özet bilgilerini getirir
   * GET /veli/dashboard/summary/:veliId
   */
  @Get('summary/:veliId')
  async getSummary(@Param('veliId') veliId: string) {
    return await this.veliDashboardService.getSummary(veliId);
  }

  /**
   * Velinin öğrencisini getirir
   * GET /veli/dashboard/student/:veliId
   */
  @Get('student/:veliId')
  async getStudent(@Param('veliId') veliId: string) {
    return await this.veliDashboardService.getStudent(veliId);
  }

  /**
   * Öğrencinin raporlarını getirir
   * GET /veli/dashboard/reports/:veliId
   */
  @Get('reports/:veliId')
  async getReports(@Param('veliId') veliId: string) {
    return await this.veliDashboardService.getReports(veliId);
  }

  /**
   * Öğrencinin öğretmenlerini getirir
   * GET /veli/dashboard/teachers/:veliId
   */
  @Get('teachers/:veliId')
  async getTeachers(@Param('veliId') veliId: string) {
    return await this.veliDashboardService.getTeachers(veliId);
  }

  /**
   * Belirli bir raporun detayını getirir
   * GET /veli/dashboard/report/:veliId/:raporId
   */
  @Get('report/:veliId/:raporId')
  async getReportDetail(
    @Param('veliId') veliId: string,
    @Param('raporId') raporId: string,
  ) {
    return await this.veliDashboardService.getReportDetail(veliId, raporId);
  }
}

