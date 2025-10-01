// Layout Controller - API endpoints for layout management
// This controller provides REST API endpoints for managing user layouts

import { Request, Response } from 'express';
import { LayoutService } from '../services/LayoutService';
import { 
  UpdateLayoutPreferencesRequest, 
  UpdateComponentStateRequest, 
  UpdateNavigationRequest,
  AddFavoriteRequest,
  LayoutConfigResponse 
} from '../types/layout';

export class LayoutController {
  constructor(private layoutService: LayoutService) {}

  // ===== LAYOUT PREFERENCES ENDPOINTS =====

  /**
   * GET /api/layout/preferences
   * Get user's layout preferences
   */
  async getLayoutPreferences(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;

      const preferences = await this.layoutService.getUserLayoutPreferences(userId, tenantId);
      
      res.json({
        success: true,
        data: preferences
      });
    } catch (error) {
      console.error('Error getting layout preferences:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get layout preferences'
      });
    }
  }

  /**
   * PUT /api/layout/preferences
   * Update user's layout preferences
   */
  async updateLayoutPreferences(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const updates: UpdateLayoutPreferencesRequest = req.body;

      const preferences = await this.layoutService.updateLayoutPreferences(
        userId, 
        tenantId, 
        updates
      );
      
      res.json({
        success: true,
        data: preferences
      });
    } catch (error) {
      console.error('Error updating layout preferences:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update layout preferences'
      });
    }
  }

  // ===== COMPONENT STATES ENDPOINTS =====

  /**
   * GET /api/layout/components/states
   * Get all component states for user
   */
  async getComponentStates(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;

      const states = await this.layoutService.getAllComponentStates(userId, tenantId);
      
      res.json({
        success: true,
        data: states
      });
    } catch (error) {
      console.error('Error getting component states:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get component states'
      });
    }
  }

  /**
   * GET /api/layout/components/states/:componentId
   * Get specific component state
   */
  async getComponentState(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const { componentId } = req.params;

      const state = await this.layoutService.getComponentState(userId, tenantId, componentId);
      
      if (!state) {
        res.status(404).json({
          success: false,
          error: 'Component state not found'
        });
        return;
      }

      res.json({
        success: true,
        data: state
      });
    } catch (error) {
      console.error('Error getting component state:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get component state'
      });
    }
  }

  /**
   * PUT /api/layout/components/states/:componentId
   * Update component state
   */
  async updateComponentState(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const { componentId } = req.params;
      const { componentType, state }: UpdateComponentStateRequest = req.body;

      const updatedState = await this.layoutService.updateComponentState(
        userId,
        tenantId,
        componentId,
        componentType,
        state
      );
      
      res.json({
        success: true,
        data: updatedState
      });
    } catch (error) {
      console.error('Error updating component state:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update component state'
      });
    }
  }

  // ===== NAVIGATION ENDPOINTS =====

  /**
   * GET /api/layout/navigation
   * Get user's navigation configuration
   */
  async getNavigation(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;

      const navigation = await this.layoutService.getUserNavigation(userId, tenantId);
      
      res.json({
        success: true,
        data: navigation
      });
    } catch (error) {
      console.error('Error getting navigation:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get navigation'
      });
    }
  }

  /**
   * PUT /api/layout/navigation
   * Update navigation permissions
   */
  async updateNavigation(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const { navigationItems }: UpdateNavigationRequest = req.body;

      const updatedNavigation = await this.layoutService.updateNavigationPermissions(
        userId,
        tenantId,
        navigationItems
      );
      
      res.json({
        success: true,
        data: updatedNavigation
      });
    } catch (error) {
      console.error('Error updating navigation:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update navigation'
      });
    }
  }

  // ===== FAVORITES ENDPOINTS =====

  /**
   * GET /api/layout/favorites
   * Get user's favorite navigation items
   */
  async getFavorites(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;

      const favorites = await this.layoutService.getUserFavorites(userId, tenantId);
      
      res.json({
        success: true,
        data: favorites
      });
    } catch (error) {
      console.error('Error getting favorites:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get favorites'
      });
    }
  }

  /**
   * POST /api/layout/favorites
   * Add item to favorites
   */
  async addFavorite(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const { navigationItem, itemType, itemId }: AddFavoriteRequest = req.body;

      await this.layoutService.addToFavorites(
        userId,
        tenantId,
        navigationItem,
        itemType,
        itemId
      );
      
      res.json({
        success: true,
        message: 'Item added to favorites'
      });
    } catch (error) {
      console.error('Error adding favorite:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to add favorite'
      });
    }
  }

  /**
   * DELETE /api/layout/favorites/:navigationItem/:itemId?
   * Remove item from favorites
   */
  async removeFavorite(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;
      const { navigationItem, itemId } = req.params;

      await this.layoutService.removeFromFavorites(
        userId,
        tenantId,
        navigationItem,
        itemId || undefined
      );
      
      res.json({
        success: true,
        message: 'Item removed from favorites'
      });
    } catch (error) {
      console.error('Error removing favorite:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to remove favorite'
      });
    }
  }

  // ===== LAYOUT TEMPLATES ENDPOINTS =====

  /**
   * GET /api/layout/templates
   * Get available layout templates
   */
  async getLayoutTemplates(req: Request, res: Response): Promise<void> {
    try {
      const templates = await this.layoutService.getLayoutTemplates();
      
      res.json({
        success: true,
        data: templates
      });
    } catch (error) {
      console.error('Error getting layout templates:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get layout templates'
      });
    }
  }

  /**
   * GET /api/layout/templates/default
   * Get default layout template
   */
  async getDefaultLayoutTemplate(req: Request, res: Response): Promise<void> {
    try {
      const template = await this.layoutService.getDefaultLayoutTemplate();
      
      res.json({
        success: true,
        data: template
      });
    } catch (error) {
      console.error('Error getting default layout template:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get default layout template'
      });
    }
  }

  // ===== LAYOUT ASSETS ENDPOINTS =====

  /**
   * GET /api/layout/assets
   * Get layout assets (CSS, JS, React islands)
   */
  async getLayoutAssets(req: Request, res: Response): Promise<void> {
    try {
      const { type } = req.query;
      const assets = await this.layoutService.getLayoutAssets(type as string);
      
      res.json({
        success: true,
        data: assets
      });
    } catch (error) {
      console.error('Error getting layout assets:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get layout assets'
      });
    }
  }

  // ===== COMPLETE LAYOUT CONFIG ENDPOINT =====

  /**
   * GET /api/layout/config
   * Get complete layout configuration for user
   * This endpoint combines all layout data for easy consumption by frontend
   */
  async getLayoutConfig(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user.id;
      const tenantId = req.user.tenantId;

      // Get all layout data in parallel
      const [
        preferences,
        componentStates,
        navigation,
        favorites,
        assets,
        template
      ] = await Promise.all([
        this.layoutService.getUserLayoutPreferences(userId, tenantId),
        this.layoutService.getAllComponentStates(userId, tenantId),
        this.layoutService.getUserNavigation(userId, tenantId),
        this.layoutService.getUserFavorites(userId, tenantId),
        this.layoutService.getLayoutAssets(),
        this.layoutService.getDefaultLayoutTemplate()
      ]);

      const config: LayoutConfigResponse = {
        preferences,
        componentStates,
        navigation,
        favorites,
        assets,
        template
      };
      
      res.json({
        success: true,
        data: config
      });
    } catch (error) {
      console.error('Error getting layout config:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to get layout configuration'
      });
    }
  }
}
