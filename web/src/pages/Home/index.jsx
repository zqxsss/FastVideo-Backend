/*
Copyright (C) 2025 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/

import React, { useContext, useEffect, useState } from 'react';
import { Button, Typography } from '@douyinfe/semi-ui';
import { API, showError, copy, showSuccess } from '../../helpers';
import { useIsMobile } from '../../hooks/common/useIsMobile';
import { StatusContext } from '../../context/Status';
import { useActualTheme } from '../../context/Theme';
import { marked } from 'marked';
import { useTranslation } from 'react-i18next';
import { IconGithubLogo, IconPlay } from '@douyinfe/semi-icons';
import { Link } from 'react-router-dom';
import NoticeModal from '../../components/layout/NoticeModal';
import {
  Moonshot,
  OpenAI,
  XAI,
  Zhipu,
  Volcengine,
  Cohere,
  Claude,
  Gemini,
  Suno,
  Minimax,
  Wenxin,
  Spark,
  Qingyan,
  DeepSeek,
  Qwen,
  Midjourney,
  Grok,
  AzureAI,
  Hunyuan,
  Xinference,
} from '@lobehub/icons';

const { Text } = Typography;

const Home = () => {
  const { t, i18n } = useTranslation();
  const [statusState] = useContext(StatusContext);
  const actualTheme = useActualTheme();
  const [homePageContentLoaded, setHomePageContentLoaded] = useState(false);
  const [homePageContent, setHomePageContent] = useState('');
  const [noticeVisible, setNoticeVisible] = useState(false);
  const isMobile = useIsMobile();
  const isDemoSiteMode = statusState?.status?.demo_site_enabled || false;
  const docsLink = statusState?.status?.docs_link || '';
  const isChinese = i18n.language.startsWith('zh');

  const displayHomePageContent = async () => {
    setHomePageContent(localStorage.getItem('home_page_content') || '');
    const res = await API.get('/api/home_page_content');
    const { success, message, data } = res.data;
    if (success) {
      let content = data;
      if (!data.startsWith('https://')) {
        content = marked.parse(data);
      }
      setHomePageContent(content);
      localStorage.setItem('home_page_content', content);

      // 如果内容是 URL，则发送主题模式
      if (data.startsWith('https://')) {
        const iframe = document.querySelector('iframe');
        if (iframe) {
          iframe.onload = () => {
            iframe.contentWindow.postMessage({ themeMode: actualTheme }, '*');
            iframe.contentWindow.postMessage({ lang: i18n.language }, '*');
          };
        }
      }
    } else {
      showError(message);
      setHomePageContent('加载首页内容失败...');
    }
    setHomePageContentLoaded(true);
  };

  useEffect(() => {
    const checkNoticeAndShow = async () => {
      const lastCloseDate = localStorage.getItem('notice_close_date');
      const today = new Date().toDateString();
      if (lastCloseDate !== today) {
        try {
          const res = await API.get('/api/notice');
          const { success, data } = res.data;
          if (success && data && data.trim() !== '') {
            setNoticeVisible(true);
          }
        } catch (error) {
          console.error('获取公告失败:', error);
        }
      }
    };

    checkNoticeAndShow();
  }, []);

  useEffect(() => {
    displayHomePageContent().then();
  }, []);

  return (
    <div className='w-full overflow-x-hidden'>
      <NoticeModal
        visible={noticeVisible}
        onClose={() => setNoticeVisible(false)}
        isMobile={isMobile}
      />
      {homePageContentLoaded && homePageContent === '' ? (
        <div className='w-full overflow-x-hidden'>
          <section className='apitu-hero-bg flex flex-col justify-center items-center text-center px-4 relative overflow-hidden'>
            {/* 背景光晕 */}
            <div className='pointer-events-none absolute inset-0'>
              <div className='absolute top-[12%] left-1/2 -translate-x-1/2 w-[480px] h-[480px] bg-purple-500/25 rounded-full blur-[140px]' />
              <div className='absolute bottom-[-10%] left-[12%] w-[360px] h-[360px] bg-fuchsia-500/15 rounded-full blur-[120px]' />
              <div className='absolute bottom-[-12%] right-[8%] w-[420px] h-[420px] bg-sky-500/20 rounded-full blur-[130px]' />
            </div>

            <div className='relative z-10 max-w-3xl mx-auto space-y-8'>
              {/* 顶部标签 */}
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-purple-200 text-xs md:text-sm font-medium'>
                <span className='opacity-80'>sora2 banana2pro gemini ChatGPT VEO3 </span>
              </div>

              {/* 标题 */}
              <h1
                className={`text-4xl md:text-6xl font-bold tracking-tight leading-tight ${isChinese ? 'md:tracking-wide' : ''}`}
              >
                <span className='apitu-hero-title-main'>{t('设计未来')}</span>
                <span className='mx-3 md:mx-4 text-3xl md:text-5xl apitu-hero-title-main'>
                  •
                </span>
                <span className='apitu-hero-title-highlight'>{t('导演视界')}</span>
              </h1>

              {/* 描述 */}
              <p className='text-base md:text-xl apitu-hero-desc-main leading-relaxed'>
                为设计师与导演打造的终极 AI 算力库。
                <br className='hidden md:block' />
                <span className='apitu-hero-desc-sub'>
                  连接 顶级模型 生成无限灵感，无限创意演绎动感影像。
                </span>
              </p>
              <Text
                type='tertiary'
                className='text-xs md:text-sm apitu-hero-subtext'
              >
                支持接入 ChatGPT gemini grok Claude qwen 等专业模型。
              </Text>

              {/* 操作按钮（保持原有功能） */}
              <div className='pt-6 flex flex-col sm:flex-row gap-4 justify-center'>
                <Link to='/console'>
                  <Button
                    theme='solid'
                    type='primary'
                    size={isMobile ? 'default' : 'large'}
                    className='!rounded-full px-10 py-2 apitu-hero-button-primary'
                    icon={<IconPlay />}
                  >
                    立即链接世界
                  </Button>
                </Link>
                {/* 文档按钮如有需要可在导航中保留，这里主视觉只保留一个 CTA */}
              </div>

              {/* 底部模型条 */}
              <div className='pt-10 md:pt-14'>
                <Text
                  type='tertiary'
                  className='text-xs md:text-sm apitu-hero-models-label uppercase tracking-[0.25em]'
                >
                  集成全球顶尖创意模型
                </Text>
                <div className='mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm md:text-base'>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    midjourney7
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    sora2
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    z-image
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    banana-2pro
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    veo3.1
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    kling
                  </span>
                  <span className='apitu-hero-models-item opacity-80 hover:opacity-100 transition'>
                    vidu
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className='overflow-x-hidden w-full'>
          {homePageContent.startsWith('https://') ? (
            <iframe
              src={homePageContent}
              className='w-full h-screen border-none'
            />
          ) : (
            <div
              className='mt-[60px]'
              dangerouslySetInnerHTML={{ __html: homePageContent }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
