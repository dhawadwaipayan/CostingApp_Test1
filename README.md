# Garment Costing App

A modern, responsive web application for generating AI-powered cost estimates for garment manufacturing. Users can upload reference images, select garment specifications, and receive detailed cost breakdowns using OpenAI's vision model.

## Features

- **AI-Powered Analysis**: Upload reference images and get intelligent cost estimates using OpenAI GPT-4 Vision
- **Image Upload**: Drag & drop or click to upload reference images
- **Smart Form**: Dynamic category options based on department selection
- **Dual Calculation Methods**: AI analysis or standard calculation
- **Real-time Validation**: Form validation with visual feedback
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, Miro board-like design with smooth animations

## Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **AI Integration**: OpenAI GPT-4 Vision API
- **Icons**: Lucide React
- **Responsiveness**: Mobile-first design approach

## File Structure

```
CostingApp_Test1/
├── app/
│   ├── api/
│   │   └── analyze-garment/
│   │       └── route.ts          # OpenAI API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application
├── lib/
│   └── utils.ts                  # Utility functions
├── package.json                  # Dependencies
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── env.example                   # Environment variables template
└── README.md                     # Project documentation
```

## AI Integration Setup

### 1. OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Copy the key to your environment variables

### 2. Environment Variables

Create a `.env.local` file in your project root:

```bash
# Copy the example file
cp env.example .env.local

# Edit .env.local and add your API key
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 3. API Configuration

The app uses OpenAI's GPT-4 Vision model to analyze garment images and provide:
- Material type identification
- Complexity assessment
- Labor requirements
- Cost estimates per unit
- Detailed analysis explanation

## How to Use

1. **Upload Image**: Drag & drop or click to upload a reference garment image
2. **Select Options**: Choose department and category
3. **Choose Analysis Method**:
   - **AI Analysis**: Get intelligent cost estimates based on image analysis
   - **Standard Calculation**: Use predefined cost formulas
4. **View Results**: Review detailed cost breakdown and analysis

## Features Breakdown

### AI Analysis
- **Image Processing**: Uses GPT-4 Vision to analyze garment details
- **Smart Costing**: AI determines material type, complexity, and labor requirements
- **Detailed Breakdown**: Provides comprehensive cost analysis with explanations
- **Real-time Processing**: Fast analysis with loading states

### Standard Calculation
- **Predefined Formulas**: Based on garment categories and departments
- **Quick Results**: Instant cost calculations
- **Reliable Estimates**: Consistent pricing based on industry standards

### User Experience
- **Dual Options**: Choose between AI and standard calculation
- **Error Handling**: Clear error messages and validation
- **Loading States**: Visual feedback during processing
- **Responsive Design**: Optimized for all screen sizes

## Development Notes

### API Endpoints
- `POST /api/analyze-garment`: Sends image to OpenAI for analysis
- Accepts: `imageUrl` (base64), `department`, `category`
- Returns: Structured cost data or raw AI response

### State Management
- React hooks for local state management
- Automatic cleanup when changing inputs
- Error handling and user feedback

### Image Handling
- Base64 encoding for API transmission
- Drag & drop support
- Image preview with remove functionality
- File type validation

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `OPENAI_MODEL` | OpenAI model to use (default: gpt-4-vision-preview) | No |

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd CostingApp_Test1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your OpenAI API key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Environment Variables on Vercel
- Go to Project Settings → Environment Variables
- Add `OPENAI_API_KEY` with your actual API key
- Redeploy the project

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Future Enhancements

- **Batch Processing**: Analyze multiple images at once
- **Cost History**: Save and compare previous estimates
- **Export Functionality**: PDF/Excel cost reports
- **Advanced Analytics**: Cost trends and insights
- **Multi-language Support**: International localization
- **Custom Models**: Fine-tuned AI models for specific industries

## Contributing

This project uses:
- Next.js App Router
- TypeScript for type safety
- Tailwind CSS for styling
- OpenAI API for AI features

For production use, consider:
- Rate limiting for API calls
- Image compression and optimization
- Caching strategies
- User authentication
- Database integration

## License

This project is open source and available under the MIT License.

---

**Note**: This application requires an OpenAI API key for AI-powered analysis. Standard calculations work without API access.
